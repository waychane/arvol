# Test & Verification Report

## v0.7.8 foldable layouts

Both builds passed. The test suites passed 167 Node tests and 41 Python tests. The Chinese and English browser flows completed, and all 12 WebGL captures finished without console errors.

- `node scripts/verify-rooms.cjs` checks the built Studio and card at 466 × 678, 951 × 669 and back. It verifies the panel edge, gesture clearance, a four-row list without scrolling, and a longer English list with an offline room. The last switch remains accessible after scrolling. A short embedded card retains its own height.
- In an iPhone Duo simulator, an offline WKWebView used native insets of 84 points on the right and 34 at the bottom. The test resized the view to simulate the open screen and returned to the folded size. The canvas returned to 382 × 326 CSS pixels, the lighting panel reached the bottom edge and the controls stayed above the gesture area. Physical hardware was not tested.

## v0.7.7 room controls and localization

Both builds passed with Node 26. The test suite passed 167 Node tests and 41 Python tests on Python 3.12. The WebGL 2 check captured 12 views with no console errors.

- Run `node scripts/verify-flow.cjs` and repeat with `--en` for the Chinese and English setup flows, including live language changes, draft review, linking, publishing and dashboard configuration.
- Run `node scripts/verify-rooms.cjs` for the built Studio panel and dashboard card. The browser blocks external requests. A simulated Home Assistant records service calls separately from device updates. The test checks shared circuits, cancellation, delayed state reports, undo, offline devices, switches, lit-only filtering, brightness and a folded → open → folded resize cycle with safe insets.

These checks exercise the UI and service payloads. They do not measure physical light response.

## v0.7.6 light editor

Both builds passed. Node 26 ran 150 tests and Python 3.14 ran 40. Coverage includes translating between canvas and floor coordinates, floor elevation, the 2D fallback, device availability, ambiguous Identify targets, stale revisions, preserving other floors and rolling back a failed save.

The Chromium flow ran the built Studio and card against isolated HA handlers. It checked dragging, renaming, undo, redo, screen resizing, one confirmed mock Identify request and leaving without saving. A separate edit saved the name and device link together, read the draft back and checked that another light kept its link. All 12 WebGL 2 captures completed without console errors. These checks use simulated viewports and device calls. They do not establish physical device response or native WebView behavior.

## v0.7.5 rendering checks

Both builds passed. Node 26 ran 141 tests and Python 3.14 ran 34. The geometry checks cover wall corners in both directions, lowered walls, straight runs, T and cross junctions, angled walls, partitions, balcony railings and bay windows. They also check for overlapping furniture surfaces and verify depth precision on a narrow canvas and clipping during room focus.

The offline Chromium flow passed with the built Studio and dashboard card. The WebGL 2 checks produced 12 captures without console errors. A separate local comparison sampled a high-contrast wall seam at 25 camera angles, spaced 0.025° apart. All 25 views showed extra edges on v0.7.4. None showed them after the fix. The check covers that seam in Chromium. It does not cover every GPU or native WebView.

## v0.7.4 binding checks

Both builds passed. Node 26 ran 128 tests and Python 3.14 ran 34. The matching tests cover ambiguous names, room conflicts, numbered spotlights, auxiliary lights, stale entities and saved links. The independent WebGL 2 run produced 12 captures without console errors.

The offline Chromium flow used the built panel, Python WebSocket handlers and a simulated registry. It checked a 360 × 640 layout, cancellation, one confirmed Identify request, moving to the next device without another request, manual selection, review warnings and saving. A second editor changed a link while the review was open. The first editor kept its unsaved selection until the user reloaded the winning change. Physical light responses and the native mobile app still require on-device verification.

## v0.7.3 release checks

Both builds and all 135 tests passed (116 Node, 19 Python). The offline Chromium flow verified the setup screens, the light count after linking a test device, draft review, publication and dashboard changes. The WebGL 2 checks produced 12 captures without console errors. The English and Chinese screenshots use the Southlight example.

## v0.7.2 release checks

Both builds passed on Node 26. All 116 Node tests and 19 Python integration tests passed with Python 3.14. The new checks cover the Arvol name, preservation of custom entry titles and compatibility with existing card and integration identifiers.

The offline Chromium flow passed from first launch through dashboard setup, including direct 3D startup for a single published plan. The WebGL 2 render check produced 12 captures without console errors. These checks used test data and sent no commands to household devices.

## 1. v0.7.1 release checks

Run `npm ci`, then `npm run build`, `npm run build:core` and `npm run test:all`. The release check used Node 26 and Python 3.12.

| Check | Result | Coverage |
| --- | --- | --- |
| Node test runner | 114 passed | Models, lighting, rendering, Studio, local MCP, dashboard changes, review state and card lifecycle |
| Python integration tests | 17 passed | HA API fixtures, revision conflicts, permissions, storage, independent copies and deletion |
| Browser flow | Passed | Built HA modules with the Python integration handlers, isolated storage, test registry and simulated Lovelace |
| Desktop and mobile rendering | 12 captures | Three benchmark plans, three appearances and the classic card in Chromium with WebGL 2 |

For the browser flow, make Playwright and its Chromium browser available, then run `node scripts/verify-flow.cjs` from the repo root. Set `PYTHON` to select a Python executable and `HC_SCREENSHOT_DIR` to save example screenshots. The test checks direct 3D startup with one published plan, draft-only and multi-plan libraries, recovery from an incomplete response and access to My plans from 3D. It returns from the card to setup, checks that demo lights send no commands, and exercises draft creation, review, publication, card changes, library management, file import and a device-local default. See [first launch](screenshots/setup-welcome.png), [plans](screenshots/setup-library.png), [setup](screenshots/setup-guide.png) and [card preview](screenshots/setup-dashboard.png).

For the independent render checks, use `npm run screenshots` with `CHROME_PATH` and optionally `HC_SCREENSHOT_DIR`. The three benchmark plans are loaded directly from JSON. Southlight is the only built-in example.

A separate read-only check used the existing HA installation and the new frontend to open the only published plan directly in 3D with no device default, review it in 3D and from above, list dashboards and preview the actual card. The release checks kept writes and device commands isolated. The test harness does not replace on-device checks of the Companion app, physical lighting or concurrent dashboard saves.

---

## 2. Three Fictional Benchmark Floor Plans

All benchmark plans are **100% fictional** (no real household data) and pass JSON Schema Draft 2020-12 and geometric validation with **0 errors and 0 warnings**.

| Metric | `apt_50m2` | `apt_100m2` | `apt_160m2` |
| --- | ---: | ---: | ---: |
| Area (m²) | 50.4 | 100.0 | 164.5 |
| Rooms | 5 | 11 | 12 |
| Walls | 16 | 33 | 43 |
| Merged shared walls | 7 | 19 | 25 |
| Openings | 8 | 17 | 16 |
| Furniture items | 21 | 31 | 36 |
| Device anchors | 4 | 6 | 6 |

### Benchmark 1: 50㎡ 一室一厅 (`apt_50m2`)

The plan includes entry, bedroom and bathroom doors, a sliding kitchen door and a sliding glass door to the balcony. It also has a bay window, a standard window and a fixed window.

- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_50m2_schematic.svg`](../examples/plans/apt_50m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_50m2.json`](../examples/plans/apt_50m2.json)
  - Corresponding YAML: [`examples/plans/apt_50m2.yaml`](../examples/plans/apt_50m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![50m² Isometric](screenshots/apt_50m2_iso.png)
  - Top View: ![50m² Top View](screenshots/apt_50m2_top.png)
  - Mobile (`390×844`): ![50m² Mobile](screenshots/apt_50m2_mobile.png)

### Benchmark 2: 100㎡ 三室两厅 (`apt_100m2`)

- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_100m2_schematic.svg`](../examples/plans/apt_100m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_100m2.json`](../examples/plans/apt_100m2.json)
  - Corresponding YAML: [`examples/plans/apt_100m2.yaml`](../examples/plans/apt_100m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![100m² Isometric](screenshots/apt_100m2_iso.png)
  - Top View: ![100m² Top View](screenshots/apt_100m2_top.png)
  - Mobile (`390×844`): ![100m² Mobile](screenshots/apt_100m2_mobile.png)

### Benchmark 3: 160㎡ 不规则多房间住宅 (`apt_160m2`)

The L-shaped great room has eight vertices, and the open kitchen uses `openSides`. The five-sided sunroom study has a 45° chamfer. The plan also includes a primary suite with a cloakroom and bathroom, plus a freestanding oak-slat partition.

The openings include a floor-to-ceiling window angled at 45°, a double entry door, French doors, a bay window and a sliding balcony door.

- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_160m2_schematic.svg`](../examples/plans/apt_160m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_160m2.json`](../examples/plans/apt_160m2.json)
  - Corresponding YAML: [`examples/plans/apt_160m2.yaml`](../examples/plans/apt_160m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![160m² Isometric](screenshots/apt_160m2_iso.png)
  - Top View: ![160m² Top View](screenshots/apt_160m2_top.png)
  - Mobile (`390×844`): ![160m² Mobile](screenshots/apt_160m2_mobile.png)

---

## 3. Visual Themes & Backward Compatibility

- **Architectural Pure White Model**: ![Architectural Theme](screenshots/theme_architectural.png)
- **Minimalist Night Mode**: ![Night Theme](screenshots/theme_night.png)
- **Classic Studio Card Regression (`preview.html`)**: ![Classic Preview](screenshots/classic_preview.png)

---

## 4. Note on Vision Model Recognition Accuracy

Per project verification honesty guidelines:
- This automated environment does not connect to an external commercial vision LLM API, so no real-world third-party floor plan recognition accuracy benchmark was fabricated here.
- Generated schematics from benchmark JSONs were strictly used for structural/rendering/MCP pipeline verification and are **never** claimed as real-world vision recognition accuracy.
- Real-world floor plan recognition depends on the user's connected vision-capable AI client (e.g., Claude, Gemini, GPT-4o) following the workflow in `AI-MODELING.md` and `src/ai/examples/prompts.md`, with mandatory visual cross-checking via `get_top_view`, `get_isometric_view`, `validate_plan`, and explicit `uncertain` item reporting.

---

## 5. Remaining validation and possible extensions

1. **On-device testing**. Verify a clean install and an upgrade in a dedicated HA environment before using production dashboards for write tests. Home Assistant saves a dashboard as a single document. The editor checks the document immediately before and after saving, but another writer could still save in between.
2. **Headless WebGL PNG Export inside MCP**: Currently `get_top_view` and `get_isometric_view` return instant zero-dependency SVG previews (<5ms, Raspberry Pi friendly). Adding an optional PNG rasterization bridge using Chromium/Canvas when available would let vision models inspect full shaded Three.js renders directly inside MCP image blocks.
3. **P2 Feature Extensions**:
   - Apple RoomPlan (`.usdz`/JSON) and CAD `.dxf` importers into `src/importers/`.
   - Additional live HA device controls in `<ha-house-control>` (climate, covers/blinds, media players, robot vacuum live map) beyond existing lighting control.
   - Multi-device collaborative locking in addition to revision checks and live WebSocket updates.
