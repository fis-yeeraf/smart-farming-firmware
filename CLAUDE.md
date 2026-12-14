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

There are no tests (`test/` holds only the PlatformIO README). Firmware can also be updated remotely via MQTT OTA (see below).

Frontend (`frontend/`): `npx gulp` minifies `index.html`, `js/*.js`, `css/*.css` into `frontend/dist/`. The `js/` and `css/` files are already-built Vite/Vue bundles; the Vue source is not in this repo. `frontend/index.html` loads its assets from `smart-farming-az.netlify.app`, not locally. The firmware does not serve the frontend.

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
- WiFi: `ESP8266WiFiMulti` over hard-coded `wifikeys[]` in `Farm.h`. If it can't connect within about 10 s, it falls back to AP mode `SMART FARMING`. mDNS hostname is `smartfarming.local`.
- HTTP (`ESP8266WebServer`, port 80): only `GET /wifi/list` (WiFi scan as JSON).
- OTA: `ESPhttpUpdate` pulls a firmware binary from `otaURL` when `ota/update` arrives.
- Timing everywhere uses the `static double previousTime = millis()` pattern instead of `delay()`. Keep `loop()` non-blocking.

## Known gotchas (current behavior, not intent)
- `updateConfig()` stages changes in `configStr`/`readyToSave`; `Farm::loop()` writes them to flash after ~5 s (debounced). `config/set` writes the file immediately but does not update the in-memory values until reboot. Values are stored as strings (`"1"`); ArduinoJson parses them back to numbers on load.
- `jsonParse(..., boolean *err)` never actually sets `*err`, so callers can't detect parse failures.
- `setRelayType()` is stored but ignored: `on()`/`off()` always write HIGH/LOW.
- WiFi credentials are hard-coded in `Farm.h`.
