# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The farm owner, who understands the system well. They control misting for a mushroom farm, mostly from a phone. They use the page inside the mushroom house (dim, humid, wet hands), outdoors in bright sun, and at home.

## Product Purpose
An ESP8266 controls a misting pump for a mushroom farm. Normally it is run over MQTT through an online dashboard. The on-board page keeps the farm controllable and misting on schedule when the internet or the router is down: live temperature/humidity, mode (MANUAL/AUTO/TIMER), manual pump control, 4 daily misting slots, and humidity/temperature thresholds. Success: the mushrooms keep getting misted, and the owner can see and change settings from a phone with no internet.

## Operating Context
- The phone joins the board's own WiFi `SMART FARMING` and opens `http://192.168.4.1`. It can also reach the board on the LAN when a router is up.
- The board has no clock. The page sends the phone's time when it opens. Until then the board doesn't know the time and slots can't run.
- The DHT22 measures air temperature/humidity. For mushrooms, air humidity is the key signal.

## Capabilities and Constraints
- Page served gzipped from firmware flash, ≤ 12 KB gzipped. No external requests (no CDN, no web fonts). Must render Thai.
- UI language: Thai.
- Plain HTML/CSS/JS in one file (`web/index.html`), talking to the board's JSON API (`/api/status`, `/api/time`, `/api/mode`, `/api/pump`, `/api/settings`).
- Pump buttons work only in MANUAL. Slots: start time + 1–120 minutes, daily.

## Brand Commitments
None of its own. DESIGN.md is a borrowed style reference (a real company's site). Use its palette and flat style only, never its name, logo or content.

## Evidence on Hand
None. Don't fabricate readings or claims.

## Product Principles
- Never hide a reason misting might not happen. Unknown time and sensor errors must be impossible to miss.
- The current state (readings, mode, pump) comes first; settings come second.
- Works the same with no internet as with it.

## Accessibility & Inclusion
Must stay readable in direct sunlight and in a dim room, and be operable with wet hands: high contrast and large touch targets.
