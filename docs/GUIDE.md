# Arvol user guide

[Home](../README.md) &emsp; **English** / [简体中文](GUIDE.zh-CN.md)

Administrators can open **Arvol** in the sidebar to create and publish plans in **Arvol Studio**. Add an **Arvol** card to the dashboard you use every day. Both views use the plans and light bindings stored in Home Assistant.

[Installation](#installation) &ensp; [Studio](#opening-studio) &ensp; [AI modeling](#modeling-from-an-image) &ensp; [Dashboard](#dashboard-cards) &ensp; [YAML](#card-options) &ensp; [Updates](#updates-and-rollback) &ensp; [Development](#local-development)

## Installation

<!-- ha-marketplace:exclude-start -->
Use [Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=arvol&category=integration) on Home Assistant 2026.11 or later, or [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=arvol&category=integration) on earlier versions. If the redirect fails, add the repository by URL in Marketplace or use **HACS → ⋮ → Custom repositories**. Select **Integration** when asked for a category.

```text
https://github.com/waychane/arvol
```
<!-- ha-marketplace:exclude-end -->

1. Install Arvol. For a manual install, download a [release](https://github.com/waychane/arvol/releases/latest) and copy the entire `house_control` folder from `custom_components/` into `/config/custom_components/`, including the shared JavaScript files under `frontend/`.
2. **Restart Home Assistant.** Open [Settings → Devices & services → Add integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control) and search for **Arvol**.
3. Refresh the browser or reopen the app. Sign in as an administrator to see **Arvol** in the sidebar. The integration registers its own frontend resources. There is no separate card to install.

## Opening Studio

Studio and dashboard cards follow each person’s Home Assistant language. Chinese locales use Simplified Chinese. All other locales use English. Your own plan, room and light names stay as entered.

To keep a card in English, select **Language → English** in the card editor or add `language: en` to the card YAML. Choose **Follow Home Assistant** to return to automatic selection.

A link to a specific plan opens that plan. Otherwise Studio checks for a default saved for your Home Assistant account in this browser. Set or remove it in **My plans → …**.

| With no saved default | What opens |
| --- | --- |
| No plans | The welcome screen with **Try demo** and three ways to create a draft |
| One published plan, with or without other drafts | The published version in 3D |
| Only drafts, or several published plans | **My plans** |
| Loading failed | **Retry** after the connection recovers |

From 3D, choose **… → My plans**. If any plans are saved, select **New plan** to return to the welcome screen. **Try demo** runs seven simulated lights locally. **Start with Southlight** creates a separate draft when you confirm its name and ID.

**Import a plan** on the welcome screen accepts an Arvol JSON or YAML file up to 2 MiB. Pick a new ID to keep existing plans intact. Importing from **inside the editor** can replace the current draft after confirmation. Export a copy first if you need both versions.

## Modeling from an image

If you only want to compare your drawing with an existing model, open **Edit → Floor Plan → Pick Image**. Adjust scale and opacity to align the drawing. The overlay stays in your browser.

To turn a drawing into a draft, use an AI client that can inspect images and call MCP tools.

1. In **Settings → Devices & services**, add Home Assistant’s **Model Context Protocol Server**. Select **Arvol** in its LLM API settings.
2. Connect the client to that server. Check that it can see `house_control__get_guide`. Creating or changing a draft requires an administrator account.
3. In Studio, select **Create with AI → Copy prompt**. Send the prompt and drawing to the client. Include a known wall length if the drawing has no measurements.
4. Open **My plans → Setup progress** to review the draft. Check estimated dimensions and uncertain rooms before approving publication. Confirm light bindings in Studio.

The AI service you choose receives anything you send it. Its tools can read floor, area and entity information from Home Assistant. The demo, template, file import and manual edits work without AI.

## Review and publish

![Studio shows the current draft and five setup steps](screenshots/readme/guide-en.png)

- **Start review** opens a top view and a 3D view. Check doors, windows, walls and proportions. **White model** is available during review and editing. Confirming a review or skipping lights applies to the current revision in this browser. Review again after editing.
- **Link lights** connects positions in the model to Home Assistant devices. Choose **Skip for now** if you only need the 3D view.
- **Publish** updates cards that follow the published version. Adding a card to a dashboard is a separate step. A newer draft stays available in **Edit** and **Setup**.

### Identify and link lights

Open the **Light editor** from **My plans → Lights linked**. In **Setup**, choose **Link lights** or **Edit** in the lighting step. From the plan editor, choose **Bindings → Edit on map**.

1. **Place the lights.** Switch between the top view and 3D. Select a position to rename, drag, nudge or delete it. For a light strip you can also adjust its length and direction. To add a position, choose **+**, select a type and tap the plan. Use undo and redo to check your edits.
2. **Choose a device.** Select a position and search by name or entity ID. To unlink a light without deleting its position, open the linked device and remove the link.
3. **Identify similar lights at home.** The map offers **Identify** for unlinked, online lights with a dedicated Identify button. Check the entity ID and confirm each request. The light may flash briefly. Tap the position that responded, then apply your choice or continue to the next light. Switching lights sends no command. Arvol never cycles power to identify a light or guesses its position.
4. **Review and save.** Check any shared devices, especially if two positions should control different circuits. Saving leaves the lights on or off as they were.

#### When changes take effect

Links for existing positions take effect immediately, including on published cards. Position edits go into a draft. For example, if you move a light and change its device, the card controls the new device at the old position until you publish. Deleting a position from the draft keeps the published position and its link working until you publish the change.

#### Rooms and suggestions

Close the map to return to **Bindings**. Assign each room a Home Assistant area, then choose **Suggest** to fill empty fields. It preserves manual selections and fields you cleared. Ambiguous matches stay blank. A light without an area needs a unique full name match. Check switches, special-purpose lights and devices in other areas before choosing **Review → Save links**.

If another editor saves changes first, Studio keeps your selections and asks you to sync. Note any choices you want to keep before reloading. Reloading discards local edits.

## Dashboard cards

![Preview a published plan and choose the target dashboard, view and appearance](screenshots/readme/dashboard-en.png)

Select **Add to dashboard**, pick an editable dashboard and view, then set the initial angle and appearance. The preview in this dialog sends no device commands. Select **Add card → Open dashboard**. You can also use **Edit dashboard → Add card → Arvol** in Home Assistant.

- Use **Manage cards** to change a card or remove it while keeping the plan. Saving here makes a draft-preview card follow the published version.
- Studio checks for an existing card on the selected dashboard. Edit nested cards or multiple matches in Home Assistant. For YAML dashboards and unsupported layouts, use **Manual setup → Copy YAML** and add the card to the appropriate view.
- Direct saves require administrator access and a supported storage dashboard. Home Assistant saves the full dashboard configuration. Avoid simultaneous edits. If Studio can’t verify a save, check the dashboard and reload before retrying.

### Using the controls

- **Home** controls linked lights on every floor of this plan. A shared circuit counts once. To control one room, select its label on the plan or its name along the bottom. Select **Show lights** to switch to individual markers.
- **All on** and **All off** skip unavailable devices. When a light also belongs to another room, Arvol asks before changing the shared circuit from a room or individual control. Cancel to leave the entire selection unchanged.
- **Brightness** applies only to dimmable lights that are already on. Release the dial to send the new level. **Lit only** filters the list without changing which lights the room controls.
- **Undo** restores the previous power and brightness for the last change once Home Assistant reports the new state. Devices that changed again or went offline are skipped.

The compass resets the camera. Use the toolbar to switch between 3D and top view, or between natural and night appearance.

On devices with a side inset, check Studio’s **…** menu for canvas width options. If the model fails to render, check that the browser supports WebGL 2.

## Card options

For a saved plan, replace `my_home` with the ID shown when you open **…** next to the plan in **My plans**. Only the first two lines are required.

```yaml
type: custom:ha-house-control
plan_id: my_home
title: My home
theme: natural
view_mode: isometric
low_quality: false
show_draft: false
```

| Option | Behavior |
| --- | --- |
| `title` | Overrides the title displayed on the card. |
| `language` | `en` for English or `zh-Hans` for Simplified Chinese. Omit this option to follow Home Assistant. |
| `theme` | `natural` or `night`. Older `architectural` cards use Natural for everyday controls. |
| `view_mode` | `isometric` for 3D or `top` for the overhead view. |
| `low_quality` | Set to `true` to reduce rendering work on slower devices. |
| `show_draft` | Set to `true` to prefer a draft when available. A draft card can still control linked devices. |

By default, saved-plan cards require a published version. For a draft-only plan, publish it or enable **Show unpublished draft** in the card editor. Switching plans in the editor clears this option. If the card reports **No valid bindings**, check the light positions and links for the displayed version in Studio.

For a simulated card, use this complete configuration.

```yaml
type: custom:ha-house-control
sample: southlight
```

A `plan_id` takes priority over the demo even if loading fails. Inline `plan:` still works. Cards with no plan or sample retain the classic layout and its six light IDs.

## Managing plans

Open **My plans → …** to rename, duplicate, export or delete. Renaming keeps the ID. Publish again to update the name on published cards. A duplicate starts as a separate draft without bindings. You can export the draft or published version without device bindings.

**Deleting a plan permanently removes the draft, published version, history and bindings.** Remove or reconfigure its dashboard cards first. They remain on the dashboard after deletion.

## Updates and rollback

Older releases display **House Control** or **House Control 3D Floor Plan**. Update the existing integration in place. Arvol keeps the `house_control` integration ID, `custom:ha-house-control` card type and `ha-house-control.js` resource. Your plans, bindings and dashboard YAML stay the same.

Back up Home Assistant, then check **Settings → Updates** or HACS. Update the entire integration, restart Home Assistant and refresh the browser or reopen the app. To roll back, preserve any newer edits first, then restore the previous integration with its matching backup.

To uninstall, remove **Arvol** in **Settings → Devices & services**. Uninstall Arvol in Marketplace or HACS, or remove the manually installed folder. Restart Home Assistant.

## Local development

For the local build and tests, use Node.js 22.12+ and Python 3.12+. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [offline Studio](http://127.0.0.1:8080/studio.html), the [Southlight card](http://127.0.0.1:8080/preview.html) or the [classic card](http://127.0.0.1:8080/preview.html?classic=1). The [examples](../examples/plans/) include 50, 100 and 160 m² test plans.

The standalone pages follow your browser language. Append `?lang=en` or `?lang=zh` to `studio.html` or `preview.html` to override it. For the classic card, use `preview.html?classic=1&lang=en`.

For the standalone engine, run `npm run build:core` and `npm run test:core`. Use `build/core/index.js` for data or `build/core/web.js` for data, rendering and controls. See [engine entry points](ARCHITECTURE.md#engine-entry-points) and [light adapters](ARCHITECTURE.md#light-adapters).

### Standalone Node MCP

The [Node server](../mcp/server.js) has its own storage and tool names. The [example prompts](../src/ai/examples/prompts.md) target this server. Use Studio’s **Copy prompt** for Home Assistant.

For `create_plan`, pass `language: "en"` or `language: "zh-Hans"` to choose the default floor label. An explicit `floorName` takes priority.

```sh
node mcp/server.js --data-dir ./.house-control-data
```

For local Streamable HTTP, set `HOUSE_CONTROL_MCP_TOKEN` to a secret of at least 12 characters in the environment and run `node mcp/server.js --http --port 3141`. Keep the token out of version control.

Before replacing a draft, read `metadata.revision` and pass it as `expected_revision` in HA or `expectedRevision` in Node. On `REVISION_CONFLICT`, reload the plan and reconcile the edits.
