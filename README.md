# House Control for Home Assistant

**English** · [简体中文](README.zh-CN.md)

Select a light on a 3D floor plan, adjust its brightness, or focus on a room in Home Assistant. Start with a sample, import your own plan in the sidebar Studio, or use an MCP client to draft one from an image.

This project is an independent adaptation of [House Control by 0xProbability](https://github.com/0xProbabillity/house-control), maintained by waychane under the MIT License.

<!-- ha-marketplace:exclude-start -->
[![Open House Control in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)

Use the button above for Home Assistant 2026.11 or later. On earlier versions with HACS installed, [open House Control in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration).
<!-- ha-marketplace:exclude-end -->

<img src="docs/screenshots/controls.png" width="900" alt="Apartment example with 3D light markers, room navigation and a brightness dial">

[White model for review](docs/screenshots/theme_architectural.png) · [Night Theme](docs/screenshots/theme_night.png) · [160㎡ Irregular Residence](docs/screenshots/apt_160m2_iso.png) · [Mobile View](docs/screenshots/controls-mobile.png) · [Classic Lighting Card](docs/screenshots/classic_preview.png) · [Credits & Notices](THIRD_PARTY_NOTICES.md)

---

## Using the lighting controls

- Select a marker on the plan or a light name in the list. Use the power button or a list switch to toggle it. For dimmable lights, drag the dial and release to send one brightness command.
- Filter by room along the bottom. Choose **All** for the whole floor and tap the compass to reset the camera. The toolbar switches between 3D, top view and light or dark appearance. On devices with a side inset, the Studio **…** menu offers a choice of canvas widths.
- Studio and cards using schema 1.0 plans share the new controls. The classic demo keeps its original layout. Saved plans without bindings display the model only. Screenshots show a public sample with simulated lights.
- Home Assistant stores plans and entity bindings separately. Importing a plan sends no device commands. Local underlays stay in the browser. Images you send to an AI client are handled by that service.

---

## Quick start

[First launch](docs/screenshots/setup-welcome.png) · [My plans](docs/screenshots/setup-library.png) · [Setup progress](docs/screenshots/setup-guide.png) · [Dashboard card](docs/screenshots/setup-dashboard.png)

### Step 1 — Install House Control

<!-- ha-marketplace:exclude-start -->
1. Click the Marketplace button at the top of this page (or [open House Control in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration) on earlier HA versions), or manually add `https://github.com/waychane/ha-house-control` with category **Integration**.
2. Download / install **House Control** and restart Home Assistant.
<!-- ha-marketplace:exclude-end -->
3. Go to **[Settings → Devices & services → Add integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)** and add **House Control 3D Floor Plan**.
4. Reload your browser — **House Control** now appears in your Home Assistant sidebar (admin-only 3D Studio).

### Step 2 — Create a draft or try the controls

Open **House Control** in the sidebar. Studio opens your saved default for this browser and HA account. Without a default, a single published plan opens directly in 3D, even if you have other drafts. Daily controls use the published version. **Edit** and **Setup progress** open the latest draft when available.

With multiple published plans or only drafts and no default, Studio shows **My plans**. From 3D, choose **… → My plans → New plan** to return to setup. A link to a specific plan takes priority over the default.

If you have no plans, Studio opens setup. **Try demo** opens [Southlight](examples/plans/southlight.json), a fictional 72 m² home with seven simulated lights. Trying it saves no plan and sends no device commands.

Choose how to create your own plan.

- **Start with Southlight** copies the layout and light positions into a new draft. Give it a name and a unique ID, such as `my_home`.
- **Import a plan** opens a House Control JSON or YAML file. Pick a new ID to keep other plans intact.
- **Create with AI** gives you a modeling prompt. For this path only, add Home Assistant’s **Model Context Protocol Server** under **Settings → Devices & services**, enable the **House Control 3D Floor Plan** LLM API, and connect a vision-capable MCP client. Send the prompt and drawing to that client. It can call `house_control__*` tools to build and validate a draft. Follow the draft in Studio.

### Step 3 — Review the model, link lights and publish

Open **Setup progress** in **My plans** to resume a saved draft. Studio remembers review and skip choices for this revision in your browser. A new draft revision needs a fresh review.

1. Select **Start review**. Check the rooms and openings from above, then rotate the model to check the furniture and proportions. **White model** is available during review and editing only. In **Edit**, you can overlay a local drawing or adjust scale. Confirm the review when the current revision looks right.
2. Choose **Link lights → Suggest Matches**, review each HA area and light, then **Confirm & Save**. Bindings are stored separately and can affect live controls immediately. Choose **Skip for now** to publish the model without linking any lights.
3. Select **Publish** and confirm. Cards displaying this plan’s published version will pick up the update. Publishing a plan does not add a dashboard card.

### Step 4 — Add the published plan to a dashboard

1. Choose **Add to dashboard** from Setup. Select an editable dashboard and view, choose 3D or top view and Natural or Night, then check the preview. This preview cannot send device commands.
2. Choose **Add card → Open dashboard**. Use **Manage cards** later to change display settings or remove the card without deleting the plan. Studio checks the selected dashboard for the same plan before adding another card. Saving changes here switches a draft-preview card to the published version.
3. Direct saves require an administrator and a supported Home Assistant storage dashboard. For a YAML dashboard or unsupported layout, use **Manual setup → Copy YAML** in the appropriate dashboard configuration. Edit nested cards or multiple matches in Home Assistant. Avoid simultaneous edits to the same dashboard. HA saves the whole configuration, so if verification fails, check the dashboard and reload before trying again.

You can also use **Edit dashboard → Add card → House Control** in HA and select a published plan in the visual editor.

### Manage plans

**My plans** shows thumbnails, publication status and linked light counts. The **…** menu lets you set a default for your HA account in this browser, rename a plan, duplicate it as an unlinked draft or export a draft or published version without light bindings. Renaming keeps the ID and takes effect on published cards when you publish again.

**Deleting a plan permanently removes its draft, published version, history and bindings.** Remove or reconfigure the dashboard cards that reference it first. Deleting the plan leaves those cards in place.

---

## Online Upgrade & Uninstall

Since v0.7.0, existing cards configured with `theme: architectural` use Natural for everyday controls. Their stored YAML does not need to change.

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
To try the Southlight demo without linking real lights, use this configuration.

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
theme: natural          # natural | night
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

Open `http://localhost:8080/studio.html` for the offline Studio. It includes Southlight. To inspect a 50, 100 or 160 m² benchmark, import a file from [examples/plans/](examples/plans/). Open `http://localhost:8080/preview.html` for the Southlight card or `http://localhost:8080/preview.html?classic=1` for the classic card.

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
