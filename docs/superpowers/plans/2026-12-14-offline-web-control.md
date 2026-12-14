# Offline Web Control Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The ESP8266 serves its own gzipped control page over an always-on AP and runs 4 daily misting slots (TIMER mode) using phone-supplied time when there is no internet.

**Architecture:** Pure slot logic lives in a header-only `lib/MistSlots` (unit-tested on the host). `Farm` gains config for slots, a time source flag, sensor health, TIMER-mode control, and a JSON HTTP API on the existing `ESP8266WebServer`. The page is one HTML file gzipped at build time by a PlatformIO pre-script into a PROGMEM array.

**Tech Stack:** PlatformIO, ESP8266 Arduino core 3.1.2 (`framework-arduinoespressif8266` 3.30102.0), ArduinoJson 6.21, PubSubClient 2.8, `ESP8266WebServer`, Unity (`pio test -e native`), Python stdlib `gzip`.

**Spec:** `docs/superpowers/specs/2026-12-14-offline-web-control-design.md`

## Global Constraints

- Board `nodemcuv2`; sketch region ~1 MB. Page ≤ **12 KB gzipped**. The build fails above that.
- Timezone fixed UTC+7 (`TIMEZONE` in `Farm.h`). The page sends a UTC epoch.
- Time is "known" when `time(nullptr) > 1704067200` (2024-01-01). Client time is applied only if NTP hasn't synced since boot.
- 4 slots: `start` 0–1439 (minutes since midnight), `dur` 1–120 minutes, `on` bool. JSON key `"slots"` in `/config.json`: `[{"on":true,"start":360,"dur":10}, ...]`.
- Setting ranges: humidity 0–100, temperature 0–60, distance ≥ 0, autoclose ≥ 0. Invalid → HTTP 400, nothing changed.
- Slots switch `PUMP` only. Every slot on/off call has the valve variant commented out next to it: `// farm.pumpOnWithValve("PUMP", "VALVE"); // enable if plumbing needs the valve`.
- AP `SMART FARMING` / `11111111` up always (WIFI_AP_STA). Page at `http://192.168.4.1`.
- `loop()` must never block for more than ~1 s (no `delay`, no blocking `WiFiMulti.run()` in loop, MQTT connect bounded).
- UI: invoke the `impeccable` skill and read `DESIGN.md` first. Style only: `#52BBB1` / `#006D7C` / `#B8E2DE`, greys `#878787` `#C7C7C7` `#E5E5E5`, `#B7128D` for warnings, flat square buttons, 8 px unit, 0.15 s transitions, system font stack (must render Thai). **No GENERIUM logo, name or content.** No external requests.
- Commits: one per task, message ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **DHT unplugged or failing from boot.** The page shows "เซนเซอร์ผิดปกติ", the sensor rule never mists, and slots still mist on time. *Test: Task 7 hardware step H3.*
2. **Upgrading a board whose `config.json` has no `slots` key.** Thresholds, mode, distance and autoclose are kept, and slots default to 4 × off. *Test: Task 7 hardware step H1.*
3. **Bad input from the page or curl** (`dur:0`, `start:1440`, `humidity:150`, non-JSON body, 3 slots). Expect 400 and an unchanged config. *Test: Task 5 Step 4 curl checks.*
4. **A slot that crosses midnight** (23:50 for 20 min). It is active 23:50–00:09. *Test: Task 1 `test_wraps_midnight`.*
5. **Reboot with no internet in the middle of a slot.** The pump stays off until a phone sends the time, then resumes the remaining minutes. The page warns while the time is unknown. *Test: Task 7 hardware step H4.*

---

### Task 1: Slot logic + host test env

**Files:**
- Create: `lib/MistSlots/MistSlots.h`
- Create: `test/test_schedule/test_main.cpp`
- Modify: `platformio.ini` (add `[env:native]`)

**Interfaces:**
- Produces (in `MistSlots.h`, no Arduino includes, `<stdint.h>`/`<stddef.h>` only):
  - `struct Slot { bool on; uint16_t start; uint16_t dur; };`
  - `constexpr size_t SLOT_COUNT = 4;`
  - `inline bool validSlot(const Slot &s)` — true iff `start <= 1439 && dur >= 1 && dur <= 120`.
  - `inline bool slotActive(const Slot *slots, size_t n, uint16_t minuteOfDay)` — any `on` slot where `(minuteOfDay - start + 1440) % 1440 < dur`.

- [ ] **Step 1: Add native env**

```ini
[env:native]
platform = native
test_framework = unity
```

- [ ] **Step 2: Write failing tests** in `test/test_schedule/test_main.cpp` (Unity, `#include <MistSlots.h>`):
  - `test_inside_and_edges`: slot `{true,360,10}` → 359 false, 360 true, 369 true, 370 false.
  - `test_disabled_slot_ignored`: `{false,360,10}` at 365 → false.
  - `test_wraps_midnight`: `{true,1430,20}` → 1429 false, 1439 true, 0 true, 9 true, 10 false.
  - `test_any_of_four`: `{{false,0,1},{true,600,5},{false,0,1},{true,1000,1}}` → 602 true, 1000 true, 1001 false.
  - `test_valid_slot`: `{true,1439,120}` true; `{true,1440,10}` false; `{true,0,0}` false; `{true,0,121}` false.

- [ ] **Step 3: Run, expect failure**

Run: `pio test -e native`
Expected: compile error, `MistSlots.h` not found.

- [ ] **Step 4: Implement `lib/MistSlots/MistSlots.h`** per the Interfaces block.

- [ ] **Step 5: Run, expect pass**

Run: `pio test -e native` → `5 test cases: 5 succeeded`. Then `pio run -e nodemcuv2` → `SUCCESS` (native env must not break the board build).

- [ ] **Step 6: Commit** `feat: add daily slot logic with host tests`

---

### Task 2: Config — slots, merge on `config/set`, in-memory sync

**Files:**
- Modify: `lib/Farm/Farm.h`, `lib/Farm/file.cpp`, `lib/Farm/mqtt.cpp:59-64`, `lib/Farm/dht.cpp` (setters), `lib/Farm/relay.cpp` (setters), `lib/Farm/Farm.cpp` (`setMode`)

**Interfaces:**
- Consumes: `Slot`, `SLOT_COUNT`, `validSlot` from Task 1.
- Produces (public on `Farm`):
  - `Slot slots[SLOT_COUNT] = {};` (all off)
  - `DynamicJsonDocument stagedConfig();`: returns the `configStr` doc if one is pending, else the file (what `updateConfig` does today).
  - `void stageConfig(JsonVariantConst doc);`: sets `configStr = toJson(doc); readyToSave = true;`
  - `void setSlots(const Slot in[SLOT_COUNT]);`: copies into `slots`, then stages `"slots"` as an array of `{on,start,dur}`.
  - `void mergeConfig(JsonObjectConst incoming);`: copies every key from `incoming` into `stagedConfig()`, calls `bindConfig`, then `saveConfig(String, false)` immediately and clears `configStr`/`readyToSave`.
  - `bindConfig` reads each key **only if present** (`containsKey`) and reads `slots` into `slots[]`, keeping only entries that pass `validSlot`.

- [ ] **Step 1:** `#include <MistSlots.h>` in `Farm.h`. Add the members above, and move the three `configKeySTR[]` copies in `file.cpp` into one file-level `static const char *const CONFIG_KEYS[]` (same order as `CONFIG_KEY`).
- [ ] **Step 2:** Rewrite `updateConfig(key, value)` as `auto c = stagedConfig(); c[CONFIG_KEYS[key]] = value; stageConfig(c);`.
- [ ] **Step 3:** Fix `jsonParse` so it sets `*err = true` on failure (today it assigns a local pointer). Callers already check `err`.
- [ ] **Step 4:** In `mqtt.cpp` `config/set`, replace `saveConfig(_message,false)` and the two clearing lines with: parse; if parse fails or the root isn't an object, log and return; else `mergeConfig(doc.as<JsonObjectConst>())`. The setters (`setHumidity`, `setTemperature`, `setDistance`, `setAutoClose`, `setMode`, `setOtaURL`) already set the member before staging. Keep that.
- [ ] **Step 5:** `initConfig` default file also writes `"slots"` (4 × `{on:false,start:0,dur:1}`).
- [ ] **Step 6: Verify:** `pio run -e nodemcuv2` → SUCCESS, and `pio test -e native` is still green.
- [ ] **Step 7: Commit** `feat: store misting slots in config; merge config/set`

---

### Task 3: Connectivity — always-on AP, non-blocking reconnect, bounded MQTT

**Files:**
- Modify: `lib/Farm/wifi.cpp`, `lib/Farm/Farm.cpp` (`loop`), `lib/Farm/mqtt.cpp` (`initMqtt`, `mqttReconnect`), `lib/Farm/Farm.h`

**Interfaces:**
- Produces: `void Farm::wifiReconnect();` (private, called from `loop()`).

- [ ] **Step 1: `initWiFi`:** `WiFi.mode(WIFI_AP_STA)`, then `WiFi.softAP(AP_SSID, AP_PASSWORD)` before trying STA. Add the 5 `wifikeys` to `WiFiMulti`, then call `WiFiMulti.run(connectTimeoutMs)` **once** (no while loop, no `wifiAP()` mode switch). `WiFi.setAutoReconnect(true)`. Always call `configTime(TIMEZONE, DST, "pool.ntp.org", "time.nist.gov")` (move it out of the connected branch). Keep the MDNS begin.
- [ ] **Step 2: `wifiReconnect()`:** while STA isn't connected, every 5 min call `WiFi.scanNetworks(/*async*/true, /*hidden*/false)`. On a later loop, when `WiFi.scanComplete() >= 0`, `WiFi.begin()` the first `wifikeys[]` SSID found, then `WiFi.scanDelete()`. Never block.
- [ ] **Step 3: MQTT:** in `initMqtt`, `_client.setSocketTimeout(2)` and `_wiFiClient.setTimeout(2000)`. In `loop`, the reconnect interval is 10 s after a success and 60 s after a failure. Add a member `unsigned long mqttRetryMs = 10000` set by `mqttReconnect()`.
- [ ] **Step 4: Verify:** `pio run -e nodemcuv2` → SUCCESS. The timing check is on hardware (Task 7, H5).
- [ ] **Step 5: Commit** `feat: keep AP up always; non-blocking WiFi/MQTT retry`

---

### Task 4: Time source, sensor health, TIMER mode

**Files:**
- Modify: `lib/Farm/Farm.h`, `lib/Farm/time.cpp`, `lib/Farm/dht.cpp`, `lib/Farm/relay.cpp`, `lib/Farm/Farm.cpp`, `src/main.cpp`

**Interfaces:**
- Consumes: `slots`, `slotActive` (Tasks 1–2).
- Produces (public on `Farm`):
  - `bool timeKnown();`: `time(nullptr) > 1704067200`.
  - `bool setTimeFromClient(time_t epoch);`: if `!ntpSynced`, `settimeofday` and return true, else false.
  - `bool ntpSynced = false;`, set in `initTime()` via `settimeofday_cb([this](bool fromSntp){ if (fromSntp) ntpSynced = true; })` (core 3.1.2 `BoolCB` overload).
  - `bool sensorOk();`: true only after the last temperature **and** humidity reads were both non-NaN. Starts false. `checkTemperature()`/`checkHumidity()` return false when `!sensorOk()`.
  - `bool isOn(const char *relayName);`: `digitalRead` of that relay's pin.
  - `bool slotNow = false;`, the result of the last `slotActive(...)` (false if time unknown or mode ≠ TIMER).
  - `void runAutoRule();`: the current AUTO block from `src/main.cpp:31-48`, moved verbatim into `Farm` (same `pumpDistance`/`relayAutoClose` pulse behavior).
  - `void runTimerMode();`: once per second, recompute `slotNow` from local `tm_hour*60+tm_min`. If `slotNow`, `on("PUMP")`. When `slotNow` goes true→false, `off("PUMP")`. When `!slotNow`, `runAutoRule()`. Commented valve lines go next to each slot on/off.

- [ ] **Step 1:** Add the members. In `relayStatus()`, skip `handleRelayAutoClose` for the relay named `"PUMP"` while `slotNow`, and reset its `currentTimeClose[i] = millis()`.
- [ ] **Step 2:** In `setMode(int mode)`: if the mode changes, `off("PUMP")` and `slotNow = false` before storing.
- [ ] **Step 3:** In `src/main.cpp` `loop()`: AUTO → `farm.runAutoRule()`; TIMER → `farm.runTimerMode()`; MANUAL → read sensors as today.
- [ ] **Step 4: Verify:** `pio run -e nodemcuv2` → SUCCESS, and `pio test -e native` green.
- [ ] **Step 5: Commit** `feat: TIMER mode with daily slots, client time, sensor health`

---

### Task 5: HTTP JSON API

**Files:**
- Create: `lib/Farm/web.cpp`
- Modify: `lib/Farm/http.cpp` (`routes()`), `lib/Farm/Farm.h`

**Interfaces:**
- Consumes: everything from Tasks 2 and 4.
- Produces:
  - `GET /api/status` → `{"epoch":<int>,"timeKnown":<bool>,"temp":<float|null>,"hum":<float|null>,"sensorOk":<bool>,"mode":0|1|2,"pump":<bool>,"slots":[{"on","start","dur"}×4],"humidity":<float>,"temperature":<float>,"distance":<int>,"autoclose":<int>}`. `temp`/`hum` are `null` when `!sensorOk()`.
  - `POST /api/time` body `{"epoch":<int seconds UTC>}` → `{"applied":<bool>}`.
  - `POST /api/mode` `{"mode":0|1|2}` → 200, or 400 if out of range.
  - `POST /api/pump` `{"on":<bool>}` → 200 in MANUAL, **409** otherwise.
  - `POST /api/settings`: any subset of `{slots (exactly 4), humidity, temperature, distance, autoclose}`. Validate everything first. On any invalid field → 400 `{"error":"<field>"}` and nothing applied. On success, call the existing setters plus `setSlots`, then return the new status.
  - Body is read from `server.arg("plain")`. A body that isn't valid JSON → 400.

- [ ] **Step 1:** Implement the handlers as private `Farm` methods in `web.cpp`, and register them in `routes()` next to `/wifi/list`.
- [ ] **Step 2: Verify the build:** `pio run -e nodemcuv2` → SUCCESS.
- [ ] **Step 3: Flash and join the AP** (`pio run -t upload`, phone/laptop on `SMART FARMING`).
- [ ] **Step 4: Curl checks** (record the outputs in the task report):
  - `curl -s 192.168.4.1/api/status` → valid JSON with all keys.
  - `curl -s -XPOST -d '{"epoch":'$(date +%s)'}' 192.168.4.1/api/time` → `{"applied":true}` (no router), then the status shows `timeKnown:true`.
  - `-d '{"slots":[{"on":true,"start":360,"dur":0},{"on":false,"start":0,"dur":1},{"on":false,"start":0,"dur":1},{"on":false,"start":0,"dur":1}]}'` to `/api/settings` → 400, and status unchanged.
  - `-d '{"humidity":150}'` → 400. `-d 'not json'` → 400. A body with 3 slots → 400.
  - `-d '{"humidity":85}'` → 200. After ≥ 6 s, reboot the board and check status shows `humidity:85`.
  - `POST /api/pump {"on":true}` in AUTO → 409. In MANUAL → 200 and the relay clicks.
- [ ] **Step 5: Commit** `feat: JSON API for offline control`

---

### Task 6: Control page + gzip embed

**Files:**
- Create: `web/index.html`, `scripts/embed_web.py`
- Generated (gitignored): `lib/Farm/web_index.h`
- Modify: `platformio.ini` (`[env:nodemcuv2]` → `extra_scripts = pre:scripts/embed_web.py`), `.gitignore`, `lib/Farm/web.cpp` (`GET /`)

**Interfaces:**
- Consumes: the API from Task 5, exactly as specified there.
- Produces: `lib/Farm/web_index.h` with `const uint8_t INDEX_GZ[] PROGMEM = {...}; const size_t INDEX_GZ_LEN = <n>;`

- [ ] **Step 1: Embed script:** `scripts/embed_web.py` reads `web/index.html`, then `gzip.compress(data, 9, mtime=0)`. If the result is > 12288 bytes, print the size and `Exit(1)`. Write the header only if its content changed (avoids rebuilds). It runs with no third-party imports.
- [ ] **Step 2: Serve:** for `GET /`, `server.sendHeader("Content-Encoding","gzip")` then `server.send_P(200, PSTR("text/html; charset=utf-8"), (PGM_P)INDEX_GZ, INDEX_GZ_LEN)`.
- [ ] **Step 3: Page:** **invoke the `impeccable` skill and read `DESIGN.md` first.** One file, inline CSS/JS, Thai copy, mobile first. Sections:
  - **Status bar:** board time (`HH:MM`). A `#B7128D` warning "บอร์ดยังไม่รู้เวลา" while `timeKnown:false`, and "เซนเซอร์ผิดปกติ" while `sensorOk:false`.
  - **Readings:** temperature and humidity, large.
  - **Mode switch:** MANUAL/AUTO/TIMER.
  - **Pump:** on/off buttons, enabled only in MANUAL, with the current state shown.
  - **Settings:** 4 slot rows (checkbox, `<input type="time">`, minutes 1–120), thresholds, distance, autoclose. One Save button that shows the server's 400 field error inline.

  On load: `POST /api/time {"epoch": Math.floor(Date.now()/1000)}`, then poll `/api/status` every 3 s. The poll must not overwrite fields the user is editing. No external URLs.
- [ ] **Step 4: Verify:** `pio run -e nodemcuv2` prints the gz size, which must be ≤ 12288, and the build ends in SUCCESS. Then `grep -cE "https?://" web/index.html` prints `0`.
- [ ] **Step 5: On device:** flash, open `http://192.168.4.1` on a phone. Confirm `Content-Encoding: gzip` (`curl -sI 192.168.4.1/`), the time warning clears after load, and Save → reload keeps the values.
- [ ] **Step 6: Commit** `feat: on-board control page, gzipped into firmware`

---

### Task 7: Hardware verification + docs

**Files:**
- Modify: `CLAUDE.md` (architecture: AP+STA, `/api/*`, TIMER mode, `web/` + embed script, `pio test -e native`; remove the fixed gotcha about `jsonParse`)

- [ ] **H1 Upgrade:** flash over a board with an old `config.json` (no `slots`). Status keeps the old thresholds/mode, and slots are 4 × off.
- [ ] **H2 Slot runs:** TIMER mode, slot = now+1 min for 2 min, autoclose = 1. The pump turns on at the start, stays on for the full 2 min (not cut at 1), then turns off.
- [ ] **H3 Sensor unplugged:** unplug the DHT and reboot. The page shows "เซนเซอร์ผิดปกติ", there's no sensor misting, and a slot still mists on time.
- [ ] **H4 Offline reboot mid-slot:** router off, reboot during a slot. The pump stays off and the page warns. Open the page and the pump turns on for the rest of the slot.
- [ ] **H5 No-internet router:** router up with WAN unplugged. The page stays responsive (each `/api/status` < 1 s while MQTT retries) and the AP stays reachable. Router off: the AP stays reachable for 10 min, with no drops long enough to fail a poll more than once.
- [ ] **Step: Update `CLAUDE.md`**, then commit `docs: offline web control`.
