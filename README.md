# House Control for Home Assistant

**English** · [简体中文](README.zh-CN.md)

Select a light on a 3D floor plan, adjust its brightness, or focus on a room in Home Assistant. Start with a sample, import your own plan in the sidebar Studio, or use an MCP client to draft one from an image.

This project is an independent adaptation of [House Control by 0xProbability](https://github.com/0xProbabillity/house-control), maintained by waychane under the MIT License.

<!-- ha-marketplace:exclude-start -->
[![Open House Control in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)

Use the button above for Home Assistant 2026.11 or later. On earlier versions with HACS installed, [open House Control in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration).
<!-- ha-marketplace:exclude-end -->

<img src="docs/screenshots/controls.png" width="900" alt="Apartment example with 3D light markers, room navigation and a brightness dial">

[Architectural Theme](docs/screenshots/theme_architectural.png) · [Night Theme](docs/screenshots/theme_night.png) · [160㎡ Irregular Residence](docs/screenshots/apt_160m2_iso.png) · [Mobile View](docs/screenshots/controls-mobile.png) · [Classic Lighting Card](docs/screenshots/classic_preview.png) · [Credits & Notices](THIRD_PARTY_NOTICES.md)

---

## Using the lighting controls

- Select a marker on the plan or a light name in the list. Use the power button or a list switch to toggle it. For dimmable lights, drag the dial and release to send one brightness command.
- Filter by room along the bottom. Choose **All** for the whole floor and tap the compass to reset the camera. The toolbar switches between 3D, top view and light or dark appearance. On devices with a side inset, the Studio **…** menu offers a choice of canvas widths.
- Studio and cards using schema 1.0 plans share the new controls. The classic demo keeps its original layout. Saved plans without bindings display the model only. Screenshots show a public sample with simulated lights.
- Home Assistant stores plans and entity bindings separately. Importing a plan sends no device commands. Local underlays stay in the browser. Images you send to an AI client are handled by that service.

---

## Quick start

### Step 1: Install House Control (All-in-One Integration)

<!-- ha-marketplace:exclude-start -->
1. Click the Marketplace button at the top of this page (or [open House Control in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration) on earlier HA versions), or manually add `https://github.com/waychane/ha-house-control` with category **Integration**.
2. Download / install **House Control** and restart Home Assistant.
<!-- ha-marketplace:exclude-end -->
3. Go to **[Settings → Devices & services → Add integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)** and add **House Control 3D Floor Plan**.
4. Reload your browser — **House Control** now appears in your Home Assistant sidebar (admin-only 3D Studio).

### Step 2: Enable Home Assistant's Built-in MCP Server

1. Go to **Settings → Devices & services → Add integration** and add Home Assistant's official **Model Context Protocol Server** (`mcp_server`).
2. Select **House Control 3D Floor Plan** in your MCP Server (or Assist agent) LLM API settings.
3. Connect your vision-capable MCP client (Claude Desktop, Cursor, Codex, etc.) to your Home Assistant MCP Server endpoint.

### Step 3: Send a Floor Plan Image to AI & Watch It Build Live

1. Open **House Control** in the sidebar. Choose **… → Edit floor plan**, then **Copy AI Prompt**. On narrow screens, open **…** again in the editor toolbar.
2. Paste the prompt into your AI client along with your residential floor plan image.
3. The AI calls `house_control__*` tools to draft, validate, inspect 2D/3D SVG previews, and refine the model — while your **HA sidebar 3D Studio refreshes live on every step**.
4. Refine naturally in chat (e.g. *"expand the master bedroom 30cm to the right"*, *"change the balcony opening to a floor-to-ceiling sliding door"*, *"rotate the sofa 90° and switch all floors to light oak"*), or fine-tune furniture and scale directly in the sidebar. Click **Publish** when satisfied.

### Step 4: Bind HA Lights & Add the Dashboard Card Visually

1. In Studio, choose **… → Edit floor plan**, open the **Bindings** tab, click **Suggest HA Bindings**, review the matched rooms and lights, and click **Save Bindings**.
2. On any Home Assistant dashboard, click **Edit Dashboard → Add Card → House Control**.
3. Pick your published floor plan and preferred theme in the visual editor — no YAML needed!

---

## Online Upgrade & Uninstall

### Update and rollback
**Before upgrading a dashboard with a draft-only plan**, enable **Show unpublished draft** in the card editor (`show_draft: true`) or publish the plan in Studio. Cards with a `plan_id` load only the published version by default. Preview uses the draft when one exists. A failed request never switches to a draft or the demo. If the card reports **No valid bindings**, check the light anchors for that version in Studio.

1. Back up Home Assistant. Check **Settings → Updates** or HACS for this custom repository. It may take time for update information to refresh.
2. Update the entire integration, restart HA and reload the browser or reopen the app. For manual installs copy all of `custom_components/house_control/`, including `frontend/shared-*.js`. The integration registers the card automatically.
3. To roll back, preserve any new edits first, then restore the previous integration and its matching pre-upgrade backup.

**Custom MCP clients** should read `metadata.revision` before replacing an existing draft. Pass it as `expected_revision` in HA or `expectedRevision` in standalone Node MCP. On `REVISION_CONFLICT`, reload the plan and reconcile your edits.

### Uninstall
1. Remove **House Control 3D Floor Plan** under **Settings → Devices & services**.
2. Uninstall **House Control** in HACS / Marketplace (or remove `/config/custom_components/house_control`).
3. Restart Home Assistant.

---

<details>
<summary>Advanced / Developer Mode: Offline Studio, YAML Config & Standalone Node MCP Server</summary>

### Manual YAML Card Config
Cards added through the visual picker start with [Southlight](examples/plans/southlight.json), a fictional 72 m² home. Its seven lights run locally. Adjusting them sends no commands to Home Assistant. An empty Studio opens the same preview. Creating a draft from the template copies the floor plan and light positions without the simulated brightness values.

```yaml
type: custom:ha-house-control
sample: southlight
```

Existing cards without a plan or sample keep the classic layout and its six light IDs. Inline `plan:` configurations still work. A saved `plan_id` takes priority over the sample, even if loading fails. Switching plans in the visual editor clears draft preview. Enable it again to view the new plan's draft.

To display a saved plan, use the following configuration.

```yaml
type: custom:ha-house-control
plan_id: my_home        # loads saved plan from House Control integration
title: My Home          # optional title override
theme: natural          # natural | architectural | night
view_mode: isometric    # isometric | top
low_quality: false      # set true for older tablets / low-power devices
show_draft: false       # set true to preview unpublished drafts on the card
```

### Offline 3D Studio & Local Development (Requires Node.js 22.12+ & Python 3.12+)

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
python3 -m http.server 8080
```

Open `http://localhost:8080/studio.html` for the offline Studio. It bundles Southlight and the 50, 100 and 160 m² examples. Open `http://localhost:8080/preview.html` for the Southlight card or `http://localhost:8080/preview.html?classic=1` for the classic card.

For a host-independent build, run `npm run build:core` and `npm run test:core`. Use `build/core/index.js` for floor plan data or `build/core/web.js` for data plus 3D rendering and controls. Both are self-contained ES modules. See [engine entry points](docs/ARCHITECTURE.md#engine-entry-points).

The [light adapter example](docs/ARCHITECTURE.md#light-adapters) uses a local device to test dimming, shared lights across rooms and offline behavior without connecting to hardware.

### Standalone Node MCP Server (Non-HA Development)
The repository also includes a standalone Node.js MCP server (`mcp/server.js`, 42 tools + 4 resources) for local non-HA workflows:

```sh
node mcp/server.js --data-dir ./.house-control-data
# Or authenticated localhost-only Streamable HTTP mode:
HOUSE_CONTROL_MCP_TOKEN="replace-with-strong-secret" node mcp/server.js --http --port 3141
```

</details>

---

## Documentation & Deliverables

- [`AI-MODELING.md`](AI-MODELING.md) — Complete guide for AI agents (coordinates, shared walls, MCP workflow, extension points)
- [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) — Ready-to-copy CN/EN prompts for floor plan modeling & local edits
- [`src/model/schema/floorplan.schema.json`](src/model/schema/floorplan.schema.json) — JSON Schema Draft 2020-12
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Architecture, HA LLM/MCP API & WebSocket reference
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — Automated tests, 3 benchmark floor plans, WebGL screenshots & P2 roadmap
- [`southlight.json`](examples/plans/southlight.json) — Southlight, the 72 m² default sample (JSON)
- [`examples/plans/`](examples/plans/) — Fictional 50㎡, 100㎡, and 160㎡ residences (JSON, YAML, and 2D schematics)
- [`NOTICE.md`](NOTICE.md) & [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — Licenses & third-party attribution

## License

[MIT](LICENSE) · Original House Control © 2026 0xProbability · Home Assistant adaptation & AI 3D Modeling System © 2026 waychane · Three.js © 2010–2026 three.js authors.
