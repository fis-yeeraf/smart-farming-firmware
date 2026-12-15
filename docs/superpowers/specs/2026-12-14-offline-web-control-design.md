# Offline web control for the mushroom-farm mister — design

Date: 2026-12-14 · Status: approach A chosen (page embedded in firmware); doc awaiting user approval

## Intent

The board drives a misting pump for a mushroom farm. Today it is controlled only over MQTT through a public broker (`broker.hivemq.com`) and a Vue dashboard hosted on Netlify. When the internet is down, nobody can see readings or change settings, and there is no clock-based misting at all.

Goal: when the internet (or the router) is gone, a farm worker can join the board's own WiFi with a phone, open a page served by the board, and:

- see live temperature and humidity,
- set up to **4 daily misting slots** (start time + duration in minutes),
- edit the humidity/temperature thresholds and the existing distance/autoclose values,
- switch mode and, in MANUAL, turn the pump on/off.

The board keeps misting on schedule with no internet, using time sent from the phone's browser.

## Goals

- Board always reachable from a phone, with or without router/internet.
- New behavior for the existing `TIMER` mode (currently unimplemented): daily slots **plus** the existing AUTO sensor rule.
- Settings set from the page persist in `/config.json` (same file MQTT uses) and survive reboot.
- Page is small: gzipped at build time, embedded in flash, no external resources (no CDN, no web fonts).

## Non-goals

- No changes to the Netlify/Vue dashboard (its source is not in this repo).
- No login. The board's WiFi password is the only gate.
- No day-of-week schedules (daily only). Can be added later.
- No RTC hardware. No captive portal (DNS redirect); the address is `http://192.168.4.1`.
- No schedule control over MQTT.

## Anti-goals (would be a failure even if it "works")

- Updating the page or firmware wipes the user's settings/schedule (why approach B was rejected).
- The page needs the internet to load or render.
- The web page becomes unresponsive for seconds at a time while offline (see MQTT constraint).
- Schedule silently does nothing while the board doesn't know the time — this must be visible on the page.

## Constraints

- ESP8266 NodeMCU v2, Arduino framework, PlatformIO. Sketch region ~1 MB, currently 38% used. Page budget: **≤ 12 KB gzipped**.
- No RTC. Time comes from NTP (online) or from the phone (offline). After an offline reboot the board doesn't know the time until a phone opens the page.
- Timezone is fixed UTC+7 (`TIMEZONE` in `Farm.h`).
- `relayAutoClose` (default 1 min) turns off **any** relay that has been on longer than that. A 10-minute slot would be cut after 1 minute unless the pump is exempt during a slot.
- `main.cpp`'s AUTO branch calls `farm.off("PUMP")` whenever sensors are fine — in TIMER mode this must not fire while a slot is active.
- MQTT `config/set` currently **replaces** the whole config file. The dashboard bundle in this repo never sends `config/set` (only `relay/on|off` with `"PUMP"`), but the live Netlify build or another client might; any sender unaware of slots would wipe the schedule.
- `Farm::loop()` retries the MQTT connection every 10 s whenever STA is connected. With a router but no internet, the DNS lookup/connect can block `loop()` for seconds, freezing the web server and schedule.
- ESP8266 in AP+STA mode: the AP shares the STA channel; while STA is disconnected and scanning, AP clients can see brief drops.
- `DESIGN.md` describes a real company's brand (GENERIUM). Borrow style only — palette `#52BBB1` / `#006D7C` / `#B8E2DE`, greys `#878787` `#C7C7C7` `#E5E5E5`, accent `#B7128D` for alerts, flat square buttons, 8 px spacing unit, 0.15 s transitions. **No logo, name, or brand content.** Font: system font stack (PF DinText Pro is commercial and unavailable offline); must render Thai.
- UI work must use the `impeccable` skill and follow `DESIGN.md` (user rule).

## Approaches

| | Approach | Trade-off |
|---|---|---|
| **A (chosen)** | Single HTML file (`web/index.html`) gzipped at build time into a PROGMEM byte array, served by the existing `ESP8266WebServer` with `Content-Encoding: gzip`; JSON API endpoints on the same server. | One flash/OTA updates firmware + page; `config.json` untouched. Changing the page needs a rebuild. |
| B | Page in LittleFS `data/`, uploaded with `pio run -t uploadfs`. | Page editable without reflashing, but `uploadfs` replaces the whole filesystem **including `config.json`**, and the existing OTA path doesn't update the FS. Rejected. |
| C | Offline copy of the Vue dashboard. | Source not in repo; it talks MQTT to a public broker. Not viable. |

User chose A, and asked for compression and care with flash space.

## Decisions

### Connectivity
- WiFi mode **AP+STA always**: soft AP `SMART FARMING` (existing `AP_SSID`/`AP_PASSWORD`) is up from boot regardless of router; STA keeps trying the `wifikeys[]` list. Boot must not block waiting for STA beyond the current ~10 s.
- Page reachable at `http://192.168.4.1` (AP) and at the board's LAN IP / `smartfarming.local` when on the router.

### Time
- `configTime(TIMEZONE, DST, ...)` is called at boot unconditionally (sets TZ; SNTP syncs whenever internet appears).
- Page sends the browser's current time (`Date.now()`, UTC epoch) on every load to `POST /api/time`. Board applies it **only if it hasn't synced from NTP** since boot. NTP wins when available.
- "Time known" = epoch after 2024-01-01. Page shows a prominent warning while unknown.

### Schedule (TIMER mode)
- 4 slots, each `{on: bool, start: minutes since midnight (0–1439), dur: minutes (1–120)}`. Stored in `config.json` under `"slots"`.
- Level-based: every second, if time known, the pump **should be on** when the current local minute falls in `[start, start+dur)` of any enabled slot, wrapping past midnight. This makes a mid-slot reboot or a time jump resume correctly.
- TIMER logic each loop: if a slot is active → pump on, autoclose does not apply to PUMP. Otherwise → the existing AUTO rule (hot or dry ⇒ pulse pump every `distance` min, closed by `autoclose`; otherwise off).
- When a slot ends, the pump goes back under the AUTO rule (which turns it off if conditions are fine).
- If time is unknown in TIMER mode, only the AUTO rule runs.
- Slots never depend on the sensor: a slot mists on time even if the DHT fails or has no reading. A sensor failure only disables the extra sensor-triggered misting. If time is unknown **and** the sensor fails, nothing mists. The page must show both warnings.
- MANUAL and AUTO modes unchanged.
- Valve: slots switch **PUMP only**, same as AUTO today. At each spot that turns the pump on or off for a slot, leave the valve variant commented out (`// farm.pumpOnWithValve("PUMP", "VALVE");` / `pumpOffWithValve`) with a note that it's for plumbing that needs the valve. Decided by the user 2026-12-14.

### Config
- New key `slots` (array). `CONFIG_KEY`/`configKeySTR[]` ordering rule still applies to the scalar keys.
- MQTT `config/set` changes to **merge** the incoming JSON into the existing config (keys present overwrite; absent keys kept), so the dashboard can't wipe the schedule.
- Page saves go through the same staged-save path (`configStr` / `readyToSave`, written ~5 s later) and also update the in-memory values immediately.

### HTTP API (JSON, same server as `/wifi/list`)
- `GET /` → gzipped page.
- `GET /api/status` → time (epoch + known flag), temperature, humidity, mode, pump on/off, slots, humidity/temperature thresholds, distance, autoclose.
- `POST /api/time` `{epoch}`.
- `POST /api/mode` `{mode: 0|1|2}`.
- `POST /api/pump` `{on: bool}` — only honored in MANUAL; other modes return 409.
- `POST /api/settings` — any subset of `{slots, humidity, temperature, distance, autoclose}`; validated (ranges above; humidity 0–100, temperature 0–60, distance/autoclose ≥ 0) and rejected with 400 if invalid.
- Page polls `/api/status` every 3 s.

### Page
- One screen, mobile first, Thai text: status bar (time + "time unknown" warning), live readings, mode switch, pump buttons (enabled only in MANUAL), 4 slot rows, thresholds/distance/autoclose, one Save button.
- Vanilla HTML/CSS/JS, inline in one file. No frameworks, no external requests.

### Build / compression
- `web/index.html` is the source. A PlatformIO `extra_scripts` pre-build Python script (stdlib `gzip`) writes `include/web_index.h` (`const uint8_t INDEX_GZ[] PROGMEM`, plus length). The generated header is gitignored.
- Served with `Content-Encoding: gzip` from PROGMEM (no RAM copy of the page).

### MQTT while offline
- The reconnect attempt must not stall the loop for seconds. Builder measures the block time with router-up/no-internet; if it exceeds ~1 s, back off reconnect attempts (e.g. 60 s) and/or shorten the client connect timeout.

### Builder's calls (settled during review)
- Changing mode turns the pump off, so a pump started by a slot or sensor pulse doesn't keep running into MANUAL.
- A merged `config/set` also updates the values in memory right away (not only on reboot).
- STA reconnect must not block: no blocking `WiFiMulti.run()` in `loop()`; use rare retries or an async scan.
- A DHT read failure, or no good read yet since boot, shows "sensor error" on the page, and the sensor rule doesn't fire on it. Today a failed first read leaves 0 %, which counts as "dry".

## Left to the builder
- Exact file split inside `lib/Farm/` (e.g. new `schedule.cpp`, `web.cpp`).
- How to detect "synced from NTP" (e.g. `settimeofday_cb` in the ESP8266 core; verify its signature for the installed core version).
- AP+STA stability handling if testing shows AP drops while STA scans (e.g. slow STA retries when no router is found).
- One runnable check for the slot-active function (including midnight wrap), e.g. a pure function in a header and a `pio test` native env.
- Visual layout details, within `DESIGN.md` style and the impeccable skill.

## Notes for the user
- The AP password is `11111111`, and it's the only protection on the page. Worth changing.
- The Netlify dashboard may not show mode 2 (TIMER) correctly; that's outside this work.
