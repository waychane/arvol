<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="custom_components/house_control/brand/dark_icon.png">
    <img src="custom_components/house_control/brand/icon.png" width="72" height="72" alt="">
  </picture>
</p>

<h1 align="center">Arvol</h1>

<p align="center">在 Home Assistant 的 3D 户型图上，直接控制家里的灯。</p>

<p align="center">
  <a href="README.md">English</a> · <strong>简体中文</strong> &nbsp; · &nbsp;
  <a href="#安装">安装</a> · <a href="docs/GUIDE.zh-CN.md">使用指南</a> · <a href="https://github.com/waychane/arvol/releases/latest">更新记录</a>
</p>

![「南窗」的桌面和手机界面。三盏灯亮着，客厅主灯的亮度为 68%。](docs/screenshots/readme/cards-zh.png)

在图上选一盏灯，按电源键开关，转动旋钮调节亮度。点底部的房间名，就能单独查看这个房间的灯。

从 Home Assistant 侧边栏打开 **Arvol**，在工作台（Arvol Studio）里创建户型、绑定灯具。把**卡片**放到仪表板上，手机、平板和电脑都能用。

## 安装

安装 v0.7.1 或更早版本时，请搜索 **House Control** 或 **House Control 3D Floor Plan**。已安装的用户[直接更新](docs/GUIDE.zh-CN.md#更新与回退)即可保留原有户型、灯光绑定和仪表板卡片。

<!-- ha-marketplace:exclude-start -->
[![在 Home Assistant Marketplace 中打开 Arvol](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=arvol&category=integration)

Home Assistant 2026.11 及以上版本可通过 **Marketplace** 安装。旧版用户可[在 HACS 中打开仓库](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=arvol&category=integration)。如果链接无法打开，也可以[手动添加仓库](docs/GUIDE.zh-CN.md#安装)。
<!-- ha-marketplace:exclude-end -->

1. 安装 **Arvol** 集成，然后重启 Home Assistant。
2. 前往[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)，选择 **Arvol**。
3. 刷新页面，用管理员账号打开侧边栏的 **Arvol**。集成会自动注册仪表板卡片。

**先试试「南窗」。** 首次打开时点「体验示例」，就能试用这套约 72 ㎡ 的[示例户型](examples/plans/southlight.json)。七盏灯都在本地模拟，体验时不会保存户型，也不会控制家里的设备。

## 创建自己的户型

[![首次使用时，可以从「南窗」模板、户型文件或平面图开始](docs/screenshots/readme/welcome-zh.png)](docs/screenshots/readme/welcome-zh.png)

| 已有资料 | 从哪里开始 |
| --- | --- |
| 暂时没有图纸 | **以南窗为模板**，复制房间布局和灯位，创建一份独立草稿。 |
| 户型文件 | **导入户型**，选择 Arvol 格式的 [JSON 或 YAML 文件](examples/plans/)，填写新的户型 ID，例如 `my_home`。 |
| 户型平面图 | **用 AI 创建**，把工作台提供的提示词和图纸一起发给[支持看图的 MCP 客户端](docs/GUIDE.zh-CN.md#根据平面图建模)。只有这种方式需要 AI。 |

体验完示例，点 **⋯ → 我的户型** 回到创建页。如果已经保存过户型，再点「新建户型」。

## 从草稿到仪表板

[![在俯视图中切换到白模，核对房间、门窗和朝向](docs/screenshots/readme/white-zh.png)](docs/screenshots/readme/white-zh.png)

1. **核对模型。** 在[配置进度](docs/screenshots/readme/guide-zh.png)里点「开始核对」。切到俯视图检查门窗位置，再转动模型查看空间比例。核对无误后点「确认已核对」。
2. **按需绑定灯光。** 点「绑定灯光 → 自动匹配 HA 区域/灯具」，逐项核对后点「确认并保存绑定」。绑定可能立即生效。只想展示模型，可以点「稍后再说」。
3. **发布户型。** 确认发布后，引用发布版的卡片会自动更新。
4. **添加到仪表板。** 选择仪表板和视图，检查[卡片预览](docs/screenshots/readme/dashboard-zh.png)，再点「添加卡片 → 打开仪表板」。

只有一个已发布户型，且没设默认户型时，下次从侧边栏打开就会直接进入 3D。手动添加卡片时，在「我的户型」里点户型旁的「⋯」，将下面的 `my_home` 换成看到的户型 ID。

```yaml
type: custom:ha-house-control
plan_id: my_home
```

## 文档

- [使用指南](docs/GUIDE.zh-CN.md) · [卡片配置](docs/GUIDE.zh-CN.md#卡片配置) · [更新与回退](docs/GUIDE.zh-CN.md#更新与回退)
- [示例户型](examples/plans/) · [建模规范](AI-MODELING.md) · [户型数据格式](src/model/schema/floorplan.schema.json)
- [本地开发](docs/GUIDE.zh-CN.md#本地开发) · [项目架构](docs/ARCHITECTURE.md) · [测试报告](docs/TEST_REPORT.md)

## 许可与署名

本项目基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control) 独立移植到 Home Assistant，由 [waychane](https://github.com/waychane) 维护。3D 渲染使用 [Three.js](https://github.com/mrdoob/three.js)。

© 2026 0xProbability、waychane · [MIT 许可](LICENSE) · [项目署名](NOTICE.md) · [第三方许可与声明](THIRD_PARTY_NOTICES.md)
