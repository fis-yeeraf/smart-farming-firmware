---
version: 1
slug: "web-index-html"
primary_target: "web/index.html"
related_targets: []
---

# Surface: on-board control page (web/index.html)

Scope: single phone screen served by the ESP8266, offline. Mode: Operate.
Task: the farm owner checks the mister's state and changes schedule/thresholds with no internet. Used in the mushroom house (dim, wet hands), in direct sun, and at home.
Constraints: ≤12 KB gzipped, no external requests, Thai copy, system fonts. Sections and order fixed by the approved spec (docs/superpowers/specs/2026-12-14-offline-web-control-design.md).

## Direction contract

THESIS: A field instrument, not an app. State first, as big numbers, then numbered settings. Refuses the card-grid dashboard with icons and shadows.
OWN-WORLD: White ground, black type, the DESIGN.md teal family. Dark teal #006D7C carries actions (white text, ≥4.5:1), teal #52BBB1 marks "on/active" fills, light teal #B8E2DE marks selected regions, magenta #B7128D only for "misting may not happen" warnings. Flat square controls, 1px #E5E5E5 rules between sections, plain bold section heads (no numbering: order carries no information).
STORY: Top: are we misting, and is anything stopping it? Then: what mode? Then: when does it mist (24h strip), then the thresholds.
MEMORABLE MOMENT: The 24-hour strip: four slots as teal segments on a grey day bar, a dark tick at the board's current time. You see today's misting at a glance.
STATES: time unknown, sensor error, board unreachable, pump on/off, MANUAL-only pump buttons disabled with reason, save success, per-field 400 error.
AVOID: icons-as-decoration, rounded pill buttons, gradients, modals, motion beyond 150 ms state changes.
seed: none (pinned) — pinned by the request: "Style from DESIGN.md palette only (no brand). Sections: status bar with time + warnings, live temp/humidity readings, mode switch MANUAL/AUTO/TIMER, pump on/off (MANUAL only), 4 daily slots, thresholds/distance/autoclose, Save." and by the approved spec.
