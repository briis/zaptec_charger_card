# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A Home Assistant custom Lovelace card distributed via HACS (as a custom repository, not in the
default store) for a Zaptec Go 2 EV charger. Since v2 it is self-contained: it auto-detects the Zaptec
integration's entities, calls the Zaptec services directly for start/stop/amp limit, and owns the
scheduled start through **card-managed helpers (`input_datetime` time, `input_number` charge current)
+ one automation** that it creates itself (WS `input_datetime/create` / `input_number/create`,
`POST config/automation/config/<id>`). The automation is needed because a browser-only card can't
guarantee firing an action at the scheduled time if no dashboard is open.

The v1 setup (3 helpers, 3 scripts, 3 automations) still works as **legacy mode**: active when
`entity_schedule_enabled` is set in the user's config *and* that entity exists.

GitHub: https://github.com/briis/zaptec_charger_card

## Project structure

```
src/zaptec-charger-card.js  — the card (edit this)
src/art.js                  — animated SVG artwork + its CSS (ART_STYLES), imported by the card
dist/zaptec-charger-card.js — built output (committed, attached to releases)
dev-preview.html            — standalone browser harness for local dev
images/                     — README screenshots, banner.jpg, social-preview.jpg (GitHub social card)
images/source/branding.html — source for banner/social images (render with headless Chromium, mode=banner|social)
CHANGELOG.md                — Keep a Changelog; add an entry for every user-facing change
rollup.config.mjs           — bundles src → dist, minifies for production
hacs.json                   — HACS metadata (name, filename, render_readme)
.github/workflows/
  release.yml                — builds & publishes a GitHub release on vX.Y.Z tags
  validate.yml                — HACS validation on push/PR to main
```

## Dev environment

Runs inside a VS Code devcontainer (see `.devcontainer/`). The container is started automatically by VS Code.

**Port:** the dev server runs on **3000**.

```sh
npm start          # rollup --watch + serve on :3000 (run inside the container)
```

Open http://localhost:3000/dev-preview.html to preview the card live. Controls let you fake: charger
mode, whether the schedule is set up (helper + automation) / on / off, the Authorized sensor, admin vs non-admin
user, price, power, per-phase current, session energy, theme, and language. The harness provides a fake
`hass.entities`/`hass.devices` registry (one installation + one charger device in the same config
entry) so auto-detection runs as on a real install. Every `hass.callService(...)` and
`hass.callApi(...)`/`hass.callWS(...)` call is logged to the browser console and reflected back into the fake state
(`callApi` creates the fake automation after a short delay, like HA's reload), so you can click through
the start/schedule/cancel/stop/slider flows without a real Home Assistant instance.
`window.__automations` / `window.__helpers` hold what the card created. The fake `callWS` refuses
non-admins, like HA.

`docker-compose.yml` is an alternative entry point (maps `3000:3000`), but normal dev happens via the
VS Code devcontainer.

## Build

```sh
npm run build      # production bundle → dist/zaptec-charger-card.js
```

Rollup minifies for production and skips the inline source map. Always build before tagging a release.

## Releasing

```sh
git tag vX.Y.Z
git push origin main
git push origin vX.Y.Z
```

The `release.yml` workflow fires on the tag, runs `npm ci && npm run build`, and attaches
`dist/zaptec-charger-card.js` to the GitHub release. No manual upload needed.

## Card architecture

Everything lives in **`src/zaptec-charger-card.js`** as a single ES module, except the artwork in
**`src/art.js`** (rollup bundles both into one dist file). No framework — plain
custom elements with shadow DOM.

Key pieces:

| Symbol | Purpose |
|---|---|
| `TRANSLATIONS` | i18n strings for `da` and `en`; follows `hass.language`. Also contains `editor_*` keys used to translate field labels in the UI editor. |
| `editorLabel(lang, name)` | Looks up an `editor_*` key from `TRANSLATIONS` for the given language; used by `computeLabel` in the editor. |
| `DEFAULTS` | Default config. Entity roles default to `null` (= auto-detect); legacy helper/script keys default to `null`. |
| `ENTITY_MATCHERS` / `PHASE_CURRENT_MATCHER` | How each entity role is found among `platform: zaptec` registry entries: `translation_key` first, then entity_id suffix, scoped to the charger or installation device. |
| `STATE_COLORS` | Maps the 5 visual states to a color used by both the illustration LED and (implicitly) the status text. |
| `STYLES` | Shadow DOM CSS (light/dark theme via HA CSS custom properties), including the SVG illustration's state-driven animations (`state-disconnected/charging/scheduled/ready/finished`). |
| `ZaptecChargerCardEditor` | UI config editor — uses `ha-form` with `editorSchema(lang)` (expandable sections for car tiles, entity overrides and legacy fields; cleared fields are dropped from the config so they fall back to auto-detect). Field labels are translated automatically via `editorLabel`. |
| `ZaptecChargerCard` | The card itself; standard HA custom element API |
| `zaptecEntitySuggestion` | `getEntitySuggestion` for the `window.customCards` entry (HA 2026.6+ card picker "Community" suggestions): returns `{ config }` for any `platform: zaptec` entity, adding `charger_device_id` only when there are several chargers. |

### HA card API surface

- `setConfig(config)` — merges with `DEFAULTS`, rebuilds DOM
- `set hass(hass)` — updates state display
- `getConfigElement()` — returns the `ha-form`-based editor element
- `getStubConfig()` — `{}`; nothing needs filling in
- `getLayoutOptions()` — declares preferred grid size (6 col, min 4×6, max 12 col)
- `getCardSize()` — returns `6`

### State machine

`_visualState(mode, scheduleEnabled)` computes one of 5 states with this precedence (mirrors the
Jinja template logic from the original hand-built dashboard):

1. `disconnected` — charger mode is `disconnected`
2. `charging` — charger mode is `connected_charging`
3. `finished` — charger mode is `connected_finished`
4. `scheduled` — the schedule-enabled helper is `on`
5. `ready` — none of the above

Button visibility is computed independently, directly from `mode`/`scheduleEnabled`, to exactly match
the original dashboard's conditional cards (see the table in `README.md`) — including the quirk where
Start now and Schedule start can both show simultaneously in the `finished` state, since that's what
the original YAML did.

### Entity resolution

`_resolve()` runs on every `hass` update but is cached on the identity of `hass.entities`. It finds
the installation device (configured `device_id`, else the device owning the `*_available_current`
number), scopes candidates to the configured `charger_device_id` or else to the installation's config
entry, and matches each role. `_ent(role)` returns explicit config first, then the detected entity.
Without `hass.entities` (old frontends) it falls back to suffix matching over `hass.states`. Note the
installation also has `sensor.*_available_current_phase_N` — `PHASE_CURRENT_MATCHER.exclude` keeps
those out of the live-current calculation.

### Schedule (helpers + automation)

- Time: an `input_datetime` storage helper named `HELPER_NAME` (+ ` (<schedule_id>)`), created over
  WS `input_datetime/create`. Found in `hass.states` **by friendly_name**, not entity_id (the entity
  can get a `_2` suffix or be renamed). Changing the time is `input_datetime.set_datetime`, which any
  user may call — that's the point of the helper.
- Automation: id `zaptec_charger_card_schedule_<schedule_id || installation device id>`, found in
  `hass.states` by `attributes.id`. Time trigger `at: <helper entity_id>`. Its on/off state is the
  "schedule enabled" state.
- On fire: `limit_current` → charge current, 2 s, authorize if `connected_requesting` + not authorized,
  **resume** (`_resumeAction()`: resume button → `switch.turn_on` charging → `zaptec.resume_charging`) if
  `connected_finished` — a charger stopped with *Stop charging* stays finished and ignores authorize — then `automation.turn_off` on itself with
  `stop_actions: false` (the default `true` would abort its own run). A second trigger (charger mode →
  `disconnected`, id `unplugged`) restores the 0 A hold to the charge current (same template) and turns
  it off.
- `_ensureSchedule(time)` creates whatever is missing (admin only): helper → set its time →
  POST automation → wait for it to appear → turn it off. Callers then turn it on if needed.
- `_syncAutomation()` (admins, on every update, cheap when nothing changed): creates the
  charge-current helper if missing, otherwise builds `_buildAutomation()` and — only when that differs
  from the last verified version — reads the automation over WS `automation/config`, compares
  (`stableJson`, sorted keys) and rewrites it, restoring its on/off state after the async reload.
  State lives in module-level `SYNC_STATE` (per automation id: running / verified / retryAt) and
  `HELPER_CREATION` (in-flight helper creation), shared by **every card instance on the page**
  (dashboard, editor preview, other views) so two copies never create or rewrite in parallel. On
  error it retries after 60 s.
- Charge current: an `input_number` helper `CURRENT_HELPER_NAME` (0–32 A, found by friendly_name too).
  The slider writes it (`_setChargeCurrent`, skipped for 0 A). *Start now* uses `_chargeCurrent()`;
  the automation uses the same rule as Jinja (`_chargeCurrentTemplate()`): value capped at
  `max_current`, 0/missing → `max_current`. Created in `_ensureSchedule` *before* the automation, and
  by `_syncAutomation` for schedules created before it existed (beta1). Optional: without it,
  everything falls back to `max_current`.
- Slider gotcha: read `slider.value` *before* `_guard()` — `_guard` re-renders first, which resets the
  slider to the charger's current limit.
- Non-admins: everything works once both exist (`_scheduleReady()`); before that the time picker,
  toggle and Schedule start are disabled with a tooltip.

### Actions → services (built-in mode)

| Action | Service call |
|---|---|
| Start now | turn schedule automation off → `zaptec.limit_current` (`_chargeCurrent()`) → 2 s → `button.press` authorize if mode is `connected_requesting` and *Authorized* is off → resume if mode is `connected_finished` |
| Schedule start | `zaptec.limit_current` (0) → 2 s → authorize (same rule) → `_ensureSchedule` → `automation.turn_on` |
| Cancel schedule | `automation.turn_off` |
| Stop charging | `switch.turn_off` on the charging switch |
| Schedule toggle | `automation.toggle` (or `_ensureSchedule` + turn on if not set up) |
| Time picker | `input_datetime.set_datetime` on the helper (`_ensureSchedule` first if not set up) |
| Amp slider | `zaptec.limit_current` with `device_id` + `available_current`, fired on `change` (not `input`); then `input_number.set_value` on the charge-current helper if > 0 |

In legacy mode the buttons call the configured `script.*`, the toggle `input_boolean.toggle` and the
time picker `input_datetime.set_datetime`, exactly as v1. All actions go through `_guard()`, which
blocks double taps (buttons disabled while busy) and shows failures as an HA toast
(`hass-notification`).

### Artwork (`src/art.js`)

All icons are inline SVGs in the style of Bjarne's **Ambient Icons** pack (github.com/briis/Ambient-Icons):
128-unit grid, semi-realistic gradients, ground-shadow ellipse, brass accents, enamel badges, CSS-only
animation driven by classes on the `<svg>`. Drawn into the card (no dependency on Ambient Icons) so
the art can follow the card's own state. Each `*Art()` returns an svg string; `ID-` in the markup is
replaced by a unique prefix per svg so gradient ids never collide. Colour comes from the `--ac` custom
property (the charger reads it from `--zc-color`, the state color). Classes are set in `_update()` with
`element.setAttribute('class', ...)` — **not** `element.className = ...`, which is read-only on
`SVGElement` (a `TypeError` was hit and fixed during initial development; don't regress this).

| Art | Classes set by `_update()` |
|---|---|
| `chargerArt` (`#illustration`) | `state-<visual>`: LED ring pulse/breathe, cable flow + bolt badge (charging), clock badge (scheduled), check badge (finished), plug in holster (disconnected) |
| `carArt` (`#soc-<side>-art`) | `carClasses(pct, charging)`: `lv0`–`lv20` gauge fill, `ev-low/mid/ok` colour, `ev-chg` (from `_carCharging()`), `logo` (emblem `<image>` href = `*_soc_logo`); paint via `--paint`/`--paint-hi`/`--paint-lo` from `*_soc_color` (color-mix) |
| `priceArt`, `energyArt` | `act` while charging |
| `powerArt` | `powerStep(W)`: needle `g0`–`g8` (log scale) + `act` |
| `currentArt` | `currentLevel(A)`: `p0`–`p3` flow speed |
| `clockArt` (toggle; inside `.go` = Schedule start with arrow badge) | `active` when the schedule is on |
| `startArt`, `stopArt` (`act` while charging), `cancelArt` | — |

The user can replace the charger with `charger_icon` (an `ha-icon`) or `charger_image` (an `<img>`;
wins over the icon). Both are `.charger-alt` elements in grid column 2, next to the SVG; `_update()`
hides whichever two aren't in use. They get the same `state-*` classes and a `--zc-color` custom
property (the state color), which drives the icon color and a `drop-shadow` glow (`zc-glow` keyframes
while charging, `zc-breathe` for scheduled/ready, grayscale + low opacity when disconnected).
Likewise `*_soc_image` > `*_soc_icon` > the animated car on the SoC tiles.

`images/animated_artwork.png` (README) is rendered with headless Chrome from a throw-away page that
mounts five cards (one per state) with a fake `hass`, in dark and light theme.

## README links and images

HACS renders the README inside Home Assistant, where relative paths don't resolve. Always use full
URLs in `README.md`: `https://raw.githubusercontent.com/briis/zaptec_charger_card/main/images/...` for
images and `https://github.com/briis/zaptec_charger_card/blob/main/...` for links to repo files.
In-page anchors (`#setup-first-run`) are fine.

## Adding a language

1. Add a key block to `TRANSLATIONS` in `src/zaptec-charger-card.js` — copy the `en` block as a
   template. Include all status/action/editor keys.
2. Add a matching option to the `<select id="langSelect">` in `dev-preview.html`.

Language is detected automatically from `hass.language`; no config option is exposed to the user.
