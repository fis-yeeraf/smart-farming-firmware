# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

ESP8266 (NodeMCU v2) smart-farm controller, built with PlatformIO + Arduino framework. It reads a DHT22 sensor, drives relays (pump/valve), and is controlled over MQTT (public broker `broker.hivemq.com`). A separate Vue dashboard (hosted on Netlify) talks to the device through that same broker.

## Commands

```sh
pio run                         # build (env: nodemcuv2)
pio run -t upload               # flash over USB
pio device monitor              # serial monitor, 115200 baud
pio run -t uploadfs             # upload LittleFS image (only if a data/ dir is added; none exists now)
```

pio test -e native              # host unit tests (test/test_schedule: slot logic in lib/MistSlots)
```

Use `~/.platformio/penv/bin/pio` if `pio` on PATH is an older pipx install: that one can't build the `native` env. Only the pure slot logic (`lib/MistSlots/MistSlots.h`) is host-testable; `Farm` needs Arduino headers, so it is verified by building and on hardware. Firmware can also be updated remotely via MQTT OTA (see below).

```sh

Frontend (`frontend/`): `npx gulp` minifies `index.html`, `js/*.js`, `css/*.css` into `frontend/dist/`. The `js/` and `css/` files are already-built Vite/Vue bundles; the Vue source is not in this repo. `frontend/index.html` loads its assets from `smart-farming-az.netlify.app`, not locally. That dashboard (Vue, MQTT) is separate from the on-board page below.

The on-board page is `web/index.html` (plain HTML/CSS/JS, Thai). A pre-build script, `scripts/embed_web.py`, gzips it into `lib/Farm/web_index.h`, which is generated and gitignored. The build fails if the gzipped page exceeds 12 KB. UI work on it: use the impeccable skill and follow `DESIGN.md`. `DESIGN.md` is a borrowed palette and flat style from a real company's site: never use its name, logo or content. Product context is in `PRODUCT.md`.

## Architecture

- `src/main.cpp` — the only compiled entry point. Declares the relay table (`{"PUMP", D5}, {"VALVE", D6}, ...`), constructs `Farm farm(DHTPIN, DHTTYPE, 80)`, and holds the AUTO-mode control loop (turn the pump on when temperature/humidity checks trip, rate-limited by `pumpDistance` minutes).
- `lib/Farm/` — a single `Farm` class (`Farm.h`) whose methods are split by concern across files: `wifi.cpp`, `mqtt.cpp`, `relay.cpp`, `dht.cpp`, `file.cpp` (config), `http.cpp`, `ota.cpp`, `rgb.cpp`, `time.cpp`. `Farm::begin()` runs init in order: config → WiFi → MQTT → DHT → HTTP. `Farm::loop()` handles MQTT reconnect (every 10 s), the HTTP server, mDNS, and periodic status publishing.
- `_main.cpp` and `dht.cpp` at the repo root are old/scratch code. PlatformIO does not compile them (only `src/` and `lib/`). Ignore them unless asked.

### MQTT protocol
All topics are prefixed with `clientID + "/"` (default `IAM_YORK/`) via `setTopic()`. Incoming topics are matched in `Farm::callback` (`mqtt.cpp`) using `arrived("...")`.
- Subscribed: `mode/set` (0=MANUAL, 1=AUTO, 2=TIMER), `config/get`, `config/set`, `timer/distance/set`, `timer/autoclose/set`, `sensor/humidity/set`, `sensor/temperature/set`, `status/is_connected`, `sensor/rgb/set`, `relay/on`, `relay/off` (payload = relay name), `ota/set/url`, `ota/update`.
- Published: `mode/get`, `config/list`, `relay/status/on|off`, `relay/status/autoClose`, `status/connected`, `sensor/*/default`, plus the sensor readings.

To add a command: `subscribe()` it in `Farm::subscription()` and handle it in `Farm::callback()`.

### Config persistence
`/config.json` lives on LittleFS with keys `humidity, temperature, distance, autoclose, otaUrl, mode`. The `CONFIG_KEY` enum in `Farm.h` and the `configKeySTR[]` arrays in `file.cpp` (repeated three times) must stay in the same order.

### Other
- WiFi runs AP+STA always. The AP is `SMART FARMING`, page at `http://192.168.4.1`. STA tries the hard-coded `wifikeys[]` once at boot, then `wifiReconnect()` retries with an async scan every 5 min. Nothing in `loop()` may block for more than ~1 s, so MQTT uses a 2 s socket timeout and retries every 60 s after a failure. mDNS hostname is `smartfarming.local`.
- HTTP (`ESP8266WebServer`, port 80): `GET /` (gzipped page), `GET /wifi/list`, and a JSON API in `lib/Farm/web.cpp`: `GET /api/status`, `POST /api/time|mode|pump|settings`. POST bodies are JSON. Invalid input returns 400 `{"error":"<field>"}` and nothing is applied. Pump control works in MANUAL only (409 otherwise).
- Modes: MANUAL; AUTO (`runAutoRule()`: mist when temp > threshold or humidity < threshold, pulsed by `distance`/`autoclose`); TIMER (`runTimerMode()`: 4 daily slots from `config.json` `"slots"` mist on time regardless of the sensor, with the AUTO rule outside slots). The PUMP is exempt from autoclose during a slot. Changing mode turns the pump off. Valve calls next to the slot on/off code are commented out on purpose; enable them if the plumbing needs the valve.
- Time: no RTC. SNTP when online. Otherwise the page posts the phone's time (`/api/time`), applied only if NTP hasn't synced. Slots don't run until the time is known.
- Sensor: `sensorOk()` is false until both DHT reads succeed. While false, the sensor rule never mists (in AUTO either).
- OTA: `ESPhttpUpdate` pulls a firmware binary from `otaURL` when `ota/update` arrives.
- Timing everywhere uses the `static double previousTime = millis()` pattern instead of `delay()`. Keep `loop()` non-blocking.

## Known gotchas (current behavior, not intent)
- `updateConfig()`/`setSlots()` stage changes in `configStr`/`readyToSave`; `Farm::loop()` writes them to flash after ~5 s (debounced). MQTT `config/set` **merges** into the existing config, applies it in memory, and saves immediately. Scalar values may be stored as strings (`"1"`); ArduinoJson parses them back to numbers on load.
- Don't name a header `Schedule.h`: the ESP8266 core already has one, and yours would shadow it.
- `setRelayType()` is stored but ignored: `on()`/`off()` always write HIGH/LOW.
- WiFi credentials are hard-coded in `Farm.h`.
