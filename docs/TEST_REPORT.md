# Test & Verification Report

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

### Benchmark 1: 50㎡ 一室一厅 (`apt_50m2`)
- **Area**: `50.4 m²` · **Rooms**: `5` · **Walls**: `16` (`7` merged shared walls) · **Openings**: `8` (entry door, bedroom door, sliding kitchen door, bathroom door, balcony sliding glass door, bay window, standard & fixed windows) · **Furniture**: `21` · **Device Anchors**: `4`
- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_50m2_schematic.svg`](../examples/plans/apt_50m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_50m2.json`](../examples/plans/apt_50m2.json)
  - Corresponding YAML: [`examples/plans/apt_50m2.yaml`](../examples/plans/apt_50m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![50m² Isometric](screenshots/apt_50m2_iso.png)
  - Top View: ![50m² Top View](screenshots/apt_50m2_top.png)
  - Mobile (`390×844`): ![50m² Mobile](screenshots/apt_50m2_mobile.png)

### Benchmark 2: 100㎡ 三室两厅 (`apt_100m2`)
- **Area**: `100.0 m²` · **Rooms**: `11` · **Walls**: `33` (`19` merged shared walls) · **Openings**: `17` · **Furniture**: `31` · **Device Anchors**: `6`
- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_100m2_schematic.svg`](../examples/plans/apt_100m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_100m2.json`](../examples/plans/apt_100m2.json)
  - Corresponding YAML: [`examples/plans/apt_100m2.yaml`](../examples/plans/apt_100m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![100m² Isometric](screenshots/apt_100m2_iso.png)
  - Top View: ![100m² Top View](screenshots/apt_100m2_top.png)
  - Mobile (`390×844`): ![100m² Mobile](screenshots/apt_100m2_mobile.png)

### Benchmark 3: 160㎡ 不规则多房间住宅 (`apt_160m2`)
- **Area**: `164.5 m²` · **Rooms**: `12` (including 8-vertex L-shaped great room, open kitchen with `openSides`, 5-vertex 45° chamfered sunroom study, master suite + cloakroom + master bath, freestanding oak-slat partition) · **Walls**: `43` (`25` merged shared walls) · **Openings**: `16` (including angled 45° floor-to-ceiling window, double entry door, French doors, bay window, balcony sliding door) · **Furniture**: `36` · **Device Anchors**: `6`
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
