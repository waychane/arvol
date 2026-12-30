<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="custom_components/house_control/brand/dark_icon.png">
    <img src="custom_components/house_control/brand/icon.png" width="72" height="72" alt="">
  </picture>
</p>

<h1 align="center">Arvol</h1>

<p align="center">Control your Home Assistant lights from a 3D floor plan.</p>

<p align="center">
  <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a> &nbsp; · &nbsp;
  <a href="#install">Install</a> · <a href="docs/GUIDE.md">Guide</a> · <a href="https://github.com/waychane/arvol/releases/latest">Releases</a>
</p>

![Southlight on desktop and phone. Three lights are on and the lounge light is set to 68%.](docs/screenshots/readme/cards-en.png)

Select a light on the plan, then tap the power button or turn the brightness dial. Choose a room along the bottom to see just its lights.

Open **Arvol** in the Home Assistant sidebar to build your model and link lights in **Arvol Studio**. Add the **dashboard card** for everyday use on a phone, tablet or desktop.

## Install

In v0.7.1 and earlier, look for **House Control** or **House Control 3D Floor Plan**. If you already have the integration, [update in place](docs/GUIDE.md#updates-and-rollback) to keep your plans, bindings and dashboard cards.

<!-- ha-marketplace:exclude-start -->
[![Open Arvol in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=arvol&category=integration)

Use **Marketplace** on Home Assistant 2026.11 or later. On earlier versions, [open the repository in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=arvol&category=integration). If the link doesn’t open, [add the repository manually](docs/GUIDE.md#installation).
<!-- ha-marketplace:exclude-end -->

1. Install **Arvol** as an integration and restart Home Assistant.
2. Go to [Settings → Devices & services → Add integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control) and select **Arvol**.
3. Refresh the page and open **Arvol** in the sidebar as an administrator. The integration registers the card automatically.

**Try it first.** On the welcome screen, choose **Try demo**. [Southlight](examples/plans/southlight.json) is a fictional 72 m² apartment with seven simulated lights. The demo doesn’t save a plan or send commands to your devices.

## Build your floor plan

[![Create a draft from the Southlight template, a plan file or a drawing](docs/screenshots/readme/welcome-en.png)](docs/screenshots/readme/welcome-en.png)

| What you have | Where to start |
| --- | --- |
| No file yet | **Start with Southlight** copies the rooms and light positions into a new draft. |
| An Arvol file | **Import a plan** accepts [JSON or YAML](examples/plans/). Choose a new ID such as `my_home`. |
| A floor plan image | **Create with AI** gives you a prompt to send with your drawing to a [vision-capable MCP client](docs/GUIDE.md#modeling-from-an-image). Only this route requires AI. |

To leave the demo, choose **… → My plans**. If you already have plans, choose **New plan** there.

## From draft to dashboard

[![Check the layout in the overhead white model](docs/screenshots/readme/white-en.png)](docs/screenshots/readme/white-en.png)

1. **Review the model.** In [Setup](docs/screenshots/readme/guide-en.png), choose **Start review**. Check doors and windows from above, then rotate the model to check proportions. Choose **Confirm review**.
2. **Link lights if you want live controls.** Choose **Link lights → Suggest Matches**, check each light, then **Confirm & Save**. Bindings can take effect immediately. Choose **Skip for now** to display just the model.
3. Select **Publish** and confirm. Existing cards using the published plan update automatically.
4. **Add to dashboard.** Pick a dashboard and view, check the [card preview](docs/screenshots/readme/dashboard-en.png), then choose **Add card → Open dashboard**.

With one published plan and no saved default, Studio opens directly in 3D. For a manual dashboard card, replace `my_home` with the ID under **My plans → …**.

```yaml
type: custom:ha-house-control
plan_id: my_home
```

## Documentation

- [User guide](docs/GUIDE.md) · [Card options](docs/GUIDE.md#card-options) · [Updates and rollback](docs/GUIDE.md#updates-and-rollback)
- [Example plans](examples/plans/) · [Modeling reference](AI-MODELING.md) · [Plan schema](src/model/schema/floorplan.schema.json)
- [Local development](docs/GUIDE.md#local-development) · [Architecture](docs/ARCHITECTURE.md) · [Test report](docs/TEST_REPORT.md)

## Credits

An independent Home Assistant adaptation of [House Control by 0xProbability](https://github.com/0xProbabillity/house-control), maintained by [waychane](https://github.com/waychane). Built with [Three.js](https://github.com/mrdoob/three.js).

© 2026 0xProbability and waychane · [MIT License](LICENSE) · [Attribution](NOTICE.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)
