# Architecture & Interface Documentation

## 1. System Overview

Arvol separates floor plan data and rendering from device access. The Lovelace card supports both schema 1.0 and the classic format. The HA panel and offline Studio use the newer renderer.

```
┌───────────────────────────┐      ┌──────────────────────────────────┐
│ Vision-capable AI Client  │      │ Home Assistant (Assist / Native  │
│ (Claude / Cursor / Codex) │      │  MCP Server Integration)         │
└─────────────┬─────────────┘      └────────────────┬─────────────────┘
              │ MCP (stdio / localhost HTTP)        │ Official HA LLM API
              ▼                                     ▼
┌───────────────────────────┐      ┌──────────────────────────────────┐
│ Standalone MCP Server     │◄────►│ custom_components/house_control  │
│ mcp/{server,tools,store,  │ opt. │  - storage.py (.storage plans,   │
│      preview,ha-client}   │ HA   │    drafts, revisions, bindings)  │
└─────────────┬─────────────┘ API  │  - ai_tools.py (llm.API)         │
              │                    │  - websocket.py / services.py    │
              │                    │  - matching.py (HA Registries)   │
              ▼                    └────────────────┬─────────────────┘
┌───────────────────────────────────────────────────┼─────────────────┐
│ Source modules (src/)                             │ WebSocket / YAML│
│  ├─ model/      Schema 1.0, geometry, shared-wall │                 │
│  │              derivation, validation, repair,   │                 │
│  │              transactional ops, migration      ▼                 │
│  ├─ importers/  Safe JSON & YAML (JSON_SCHEMA)  ┌───────────────────┤
│  ├─ renderer/   Three.js 3D architecture,       │ Frontend Bundles  │
│  │              34 parametric furniture types,  │ - ha-house-       │
│  │              3 themes, on-demand WebGL2      │   control.js      │
│  ├─ editor/     Lightweight correction & Studio │ - ha-house-       │
│  └─ ai/         Bilingual HA matcher & guides   │   control-studio  │
└─────────────────────────────────────────────────┴───────────────────┘
```

### Engine entry points

Run `npm run build:core` after installing the locked dependencies. The two generated ES modules are local build outputs. Load one per application and retain its license header.

| Module | Contents | Host responsibilities |
| --- | --- | --- |
| `build/core/index.js` | Schema 1.0 geometry, operations, legacy data migration, JSON import and export, validation, repair and light state | Supply the plan and a separate device map. No DOM or runtime npm dependencies |
| `build/core/web.js` | All data APIs plus Three.js, `createFloorPlanScene` and `createSwitchboard` | Provide a sized canvas with WebGL 2, UI callbacks and device state. Dispose mounted views on teardown |

For example, serve the repository root and give the page a sized `<canvas>`. This module displays a public sample without registering HA elements or connecting to a device.

```js
import { parsePlanJSON, prepareModel, createFloorPlanScene } from './build/core/web.js';

const response = await fetch('./examples/plans/southlight.json');
if (!response.ok) throw new Error('Could not load the sample');
const { plan } = parsePlanJSON(await response.text());
const model = prepareModel(plan);
const scene = createFloorPlanScene(document.querySelector('canvas'), model.v1);
window.addEventListener('pagehide', () => scene.dispose(), { once: true });
```

- `prepareModel(plan)` validates a sanitized copy and exposes normalized geometry in `model.v1`. The data entry includes the geometry validator. Node's Ajv schema loader and the YAML importer stay separate.
- `makeStore({ model })` starts with unavailable lights. Update it from confirmed host state with `store.update(anchorId, patch)`. Subscribe with `store.on` and use the returned unsubscribe function on teardown. Brightness in the store ranges from 0 to 1. A demo store explicitly enables local simulation with `demo: true`.
- `visibleLamps({ model, links }, floorId, roomId)` filters before deduplicating. The host supplies a Map from anchor IDs to stable device keys. The HA adapter validates entity domains, converts device state, gates writes and enforces published versus draft retrieval. An embedded link never grants control.
- `src/legacy/` contains the original Studio preset, parser and rendering adapters. Only the compatibility card routes to them through `src/lighting.js` and `src/legacy/scene.js`. The HA panel and the shared HA chunk have no classic code. The HA frontend may still load the card resource globally.
- `npm run test:core` exercises the engines and model tests independently. `npm test` also checks both Studios and the HA split bundles. No Apple device adapter is included.

### Sample selection and compatibility

The card loads a saved `plan_id` first. Failure leaves an error visible. Without a saved ID, an inline `plan` wins over `sample`. The visual picker sets `sample: southlight` explicitly. Omitting all three selects the classic demo and preserves existing six-light configurations.

Each Studio uses a fresh copy from `src/editor/samples.js`. The Southlight template contains geometry, furniture and device anchors. `src/southlight.js` supplies localized labels and in-memory brightness values separately. Only the explicit sample preview uses these values. Selecting a saved plan with the same ID cannot enable simulation. Both engine builds remain free of bundled plans.

When importing a classic plan into schema 1.0, the original renderer's interior cutaway can be lower than a door. Migration raises the cut only as far as required by openings on shared walls, up to the floor height. Opening dimensions stay intact. A door taller than the floor still fails validation. Legacy dimensions default to estimated unless the source explicitly records calibration without an estimate flag. This conversion does not rewrite a classic card.

### Light adapters

Studio pauses commands for the active saved plan when its connection changes or a binding update arrives. A new read must confirm the mapping before controls become available. If a second binding update arrives during that read, Studio checks again. A failed check leaves controls locked and offers a retry. A matching revision number permits a bindings-only refresh only when the source also matches (draft or published).

Use `createLightController({ model, links }, adapter, onChange)` from either engine entry. One controller owns one set of bindings. The host supplies a `Map` from anchor ID to an opaque, nonempty string identifying the physical device. Keep the map outside the plan. Multiple anchors may share the same device key.

| Adapter method | Contract |
| --- | --- |
| `read(key)` | Return a synchronous snapshot from the host cache. The snapshot has boolean `available`, `on` and `dimmable` fields, fractional `brightness` from 0 to 1 and optional `temp` (kelvin) and `color` (hex RGB). Return `undefined` when unavailable. |
| `write(key, action)` | Accept explicit `{ on }` or `{ on: true, brightness }` with fractional brightness. Recheck availability and capabilities in the host. Return `false` for a rejected action or throw on transport failure. May return a Promise. |
| `subscribe(notify)` | Optional. After updating the cache, call `notify(key)` for one device or `notify()` for all. Return a synchronous unsubscribe function. Hosts without subscriptions call `controller.sync()` after state updates. |

`controller.send(id)` toggles the last confirmed power state. `controller.send(id, percent)` accepts integers 1–100 for dimmable lights. Identical device keys share an in-flight lock within a controller. Only host snapshots update real light states. The write result indicates dispatch, and the host can report the final state later. `controller.controls(floorId, roomId)` filters before deduplicating. Use `controller.store.on(({ id }) => …)` to update every 3D anchor, including aliases.

`controller.groups(floorId, locked)` returns the room lists for the active floor, all linked circuits across floors, and the current busy and undo flags. Both the card and Studio use `controller.groupAction({ action, roomId, id, percent })`. Omit both selectors for Home. A room or light request that crosses room boundaries returns `sharedRooms` before dispatch. Only resubmit the same request with `confirmed: true` after explicit approval. A changed target set requires another review.

Power actions only dispatch to available circuits whose state would change. A level change targets lit, dimmable circuits. At most four requests run concurrently. Undo uses a single controller-local snapshot and skips circuits without a matching state report or whose state subsequently changed. Reloading a plan or replacing bindings retires its controller.

This example runs after `npm run build:core` from the repository root with Node's ESM support. It uses the public 100 m² sample and the in-memory adapter. The adapter stays out of the generated bundles.

```js
import { readFileSync } from 'node:fs';
import { createLightController, prepareModel } from './build/core/index.js';
import { createLocalLights } from './src/adapters/local-lights.js';

const plan = JSON.parse(readFileSync('examples/plans/apt_100m2.json', 'utf8'));
const model = prepareModel(plan);
const links = new Map([['living.ceiling', 'one'], ['master.ceiling', 'one']]);
const adapter = createLocalLights([['one', { available: true, on: false, dimmable: true }]]);
const controller = createLightController({ model, links }, adapter);
await controller.send('living.ceiling', 40);
console.log(controller.controls()[0].percent); // 40
console.log(controller.store.state.lights['master.ceiling'].brightness); // 0.4
adapter.setOnline(false);
console.log(await controller.send('master.ceiling')); // false
controller.dispose();
```

- HA uses `createHomeAssistantLights(() => hass)` with the current host object and calls `sync()` from the HA state setter. A future native host can maintain a cache and notify the controller on changes. No native host is bundled.
- Recreate the controller after rebinding. Cancel an active dial gesture with `board.resetBindings()`, unsubscribe the scene listener and call `controller.dispose()` before replacing the view. Previously dispatched commands may still complete at the device.
- For an unbound preview only, use `createLightController({ model, demo: true })`. This mode ignores any adapter and simulates each anchor locally. Saved plans with no bindings expose no controls.
- `test/adapters.test.js` compares HA and local state on the same plan. `test/devices.test.js` covers push updates, errors, shared devices, preview isolation and teardown.

---

## 2. Single Source of Truth for Room Boundaries & Shared Walls

- Every `Room` defines its interior footprint as a simple 2D polygon `polygon: [[x, z], ...]` in meters (`X = East`, `Z = South`, `Y = Up`).
- `normalizeFloorPlan()` (`src/model/normalization.js`) groups all room boundary edges into canonical lines at **any angle** (cardinal or diagonal), splits overlapping intervals, and merges coincident adjacent edges into a single deduplicated shared wall (`rooms: [roomA, roomB]`, `kind: "interior"`).
- Unshared edges become `exterior` walls (or `railing` for balconies, `open` for `openSides`).
- Explicit `walls[]` entries either override a room-boundary wall (e.g., `load_bearing`, thicker wall, custom material) or create freestanding partitions (`kind: "partition"`).
- `openings[]` bind to their host wall segment via `from`/`to` projection or `wallId + offset + width`.

This guarantees zero duplicate wall meshes, zero Z-fighting, and full consistency whenever a room boundary is shifted (e.g., `expand_room`).

---

## 3. MCP Server Interface (`mcp/`)

### Transports & Security
- **stdio (default)**: `node mcp/server.js [--data-dir <path>]` — zero network sockets opened.
- **Streamable HTTP (opt-in)**: `HOUSE_CONTROL_MCP_TOKEN=<secret> node mcp/server.js --http --port 3141` — binds strictly to `127.0.0.1` by default and validates constant-time `Authorization: Bearer <token>` on every `/mcp` request.

### Tool Groups (42 Tools + 4 Resources)
1. **Plan Management**: `list_plans`, `get_plan`, `create_plan`, `create_draft`, `duplicate_plan`, `import_plan`, `export_plan`
2. **Granular Modeling**: `add_floor`, `add_room`, `update_room`, `add_wall`, `update_wall`, `add_door`, `add_window`, `add_furniture`, `move_furniture`, `resize_furniture`, `rotate_furniture`, `remove_object`
3. **AI Batch & Introspection**: `apply_operations`, `apply_plan_patch`, `validate_plan`, `repair_plan`, `get_plan_summary`, `get_furniture_catalog`, `get_schema`, `get_modeling_guide`
4. **Preview & Feedback**: `render_preview`, `get_top_view`, `get_isometric_view`, `get_validation_report`
5. **Draft & Revision Control**: `save_draft`, `publish_plan` (`confirm: true` required), `list_revisions`, `restore_revision`, `discard_draft`, `undo_draft`
6. **Home Assistant Registry & Matching**: `list_ha_floors`, `list_ha_areas`, `list_ha_entities`, `suggest_entity_bindings`, `get_entity_bindings`

### MCP Resources
- `house-control://schema` — JSON Schema Draft 2020-12
- `house-control://guide` — AI Modeling Guide
- `house-control://catalog` — Parametric furniture & material catalog
- `house-control://plans` — Stored plans summary

---

## 4. Home Assistant Custom Integration (`custom_components/house_control/`)

### All-in-One Frontend Registration (`__init__.py`)
On `async_setup_entry`, the integration serves `custom_components/house_control/frontend/` via `StaticPathConfig` and automatically registers:
- **`<ha-house-control>` & `<ha-house-control-editor>`** (`ha-house-control.js` via `frontend.add_extra_js_url`) — 3D Dashboard card with zero-YAML visual config editor and live `house_control_plan_updated` refresh.
- **`<house-control-panel>`** (`ha-house-control-panel.js` via `panel_custom.async_register_panel`, `require_admin=True`, `/house-control`) — Native Home Assistant sidebar 3D Studio with real-time WebSocket sync, draft/publish review, lightweight furniture & room correction, revision rollback, local-only image underlay, one-click HA Area/Entity binding, and one-click AI prompt copy.

### Frontend distribution and controls

Run `npm ci` and `npm run build` to regenerate the frontend. HA loads two ES module entry points. Their relative imports share a content-hashed module for Three.js, the renderer and lighting controls. Distribute the complete `frontend/` folder. The two files in `dist/` remain self-contained for standalone installations.

Studio and v1 dashboard cards adapt their visible lights to `src/switchboard.js` and `src/console.js`. Selecting a projected light changes the active control only. The shared light controller routes power and brightness actions through the HA adapter. Binding changes cancel in-progress adjustments. A saved plan without bindings shows no simulated switches.

In Studio control mode, the panel background extends to the bottom edge. The switchboard reserves gesture clearance inside the panel. Setup and editing still use the padded viewport. Dashboard cards calculate bottom clearance from their own height and the dynamic viewport height. Short room lists can grow up to the row height limit. Longer lists scroll independently of the dial and floor plan.

### Official LLM API (`ai_tools.py` — 18 Tools)
Registers `HouseControlLLMAPI(id="house_control")` via `homeassistant.helpers.llm.async_register_api` and implements HA 2026.8+ `async_get_tools`. When users enable Home Assistant's built-in **MCP Server** integration (`mcp_server`) and select **Arvol**, external MCP clients automatically enumerate and call:
- **Discovery & Guides**: `house_control__get_guide`, `house_control__list_plans`, `house_control__get_plan`, `house_control__get_plan_summary`
- **Draft Modeling & Validation**: `house_control__create_plan` *(admin)*, `house_control__validate_plan`, `house_control__repair_plan` *(admin)*, `house_control__save_draft` *(admin)*, `house_control__apply_operations` *(admin, atomic with `expand_room`, `clear_furniture`, `calibrate_scale`, etc.)*
- **Visual SVG Feedback (`preview.py`, zero-dependency Python)**: `house_control__get_top_view`, `house_control__get_isometric_view`
- **Draft & Version Control**: `house_control__undo_draft` *(admin)*, `house_control__discard_draft` *(admin)*, `house_control__publish_plan` *(admin, requires `confirm: true`)*, `house_control__list_revisions`, `house_control__restore_revision` *(admin)*
- **Home Assistant Bindings**: `house_control__suggest_bindings`, `house_control__get_bindings`

### Saving and restoring drafts

Read the active plan and retain its `metadata.revision` separately from local changes. When replacing an existing plan with a full draft, pass that number as `expected_revision` in HA WebSocket and HA MCP, or `expectedRevision` in standalone MCP. The same rule applies to standalone imports. An omitted version or zero allows creation only. On `REVISION_CONFLICT`, reload and reconcile local edits before retrying.

Clients can also pass the reviewed revision to guard undo, discard, repair, restore, and publish. Restoring a snapshot creates a new draft revision. Publishing requires a separate request with `confirm: true`. A revision ID such as `rev_0031` selects a snapshot and is distinct from the numeric revision used for conflict detection.

HA retains the latest 30 snapshots per plan. Older stores with repeated IDs get distinct identifiers on load, persisted at the next write. Use a single standalone server process per data directory. It stages files and rolls back synchronous write failures, but does not provide crash recovery across multiple files.

### Authenticated WebSocket API & Live Event Bus (`websocket.py`, `storage.py`)
Every mutation in `HouseControlStore` fires `house_control_plan_updated` (`{ plan_id, action, timestamp }`) on `hass.bus` so both `<house-control-panel>` and `<ha-house-control>` cards auto-refresh in real time.
- `house_control/plans/list`
- `house_control/plans/get` (returns plan + separately stored bindings + validation)
- `house_control/plans/create` *(admin)*
- `house_control/plans/save_draft` *(admin)*
- `house_control/plans/discard_draft` *(admin)*
- `house_control/plans/undo_draft` *(admin)*
- `house_control/plans/repair` *(admin)*
- `house_control/plans/publish` *(admin, `confirm: true`)*
- `house_control/plans/revisions`
- `house_control/plans/restore` *(admin)*
- `house_control/ha_context`
- `house_control/bindings/suggest`
- `house_control/bindings/save` *(admin)*

### Reviewing light bindings

Studio passes any selected `area_bindings` to the suggestion handler. A weak area match has `autoMatch: false`. Both matchers reserve saved links and distinguish `name_area` from a globally unique `name_only` match. Only an explicit review can save links.

The client submits `expected_revision`, `expected_area_bindings` and `expected_entity_bindings` with its replacement maps. The store checks the visible snapshot under its write lock. A competing save returns `REVISION_CONFLICT` even when the plan revision did not change. New links must resolve to available entities. Unchanged offline links and anchors unique to another revision survive edits.

Identify is a separate, user-confirmed Studio action. The registry supplies `identify_entity_id` only when a device has a single visible light and a single visible Identify button. Studio rechecks that association and the live states before calling `button.press`. Neither a plan file nor a suggestion supplies the button target. There is no power-toggle fallback.

---

## 5. Privacy & Security Guarantees

1. **Zero unsolicited cloud calls**: No commercial AI API keys required; floor plan images are never uploaded by Arvol.
2. **Draft-first workflow**: All AI edits land in `drafts`; publishing requires `confirm: true` and 0 validation errors.
3. **Strict binding isolation**: `DeviceAnchor` inside floor plans is spatial metadata only. Embedded `link`, `tuya`, `stream`, and `bindings` fields are scrubbed on import. Real HA entity bindings live in separate storage and never auto-execute HA services.
4. **Input hardening**: 2 MiB size limit, nesting depth limit (24), object count caps (`maxRooms=200`, `maxFurniture=1000`, `maxPolygonVertices=128`), prototype-pollution key scrubbing, and `js-yaml` `JSON_SCHEMA` safe parsing.
