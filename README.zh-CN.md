<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="custom_components/house_control/brand/dark_icon.png">
    <img src="custom_components/house_control/brand/icon.png" width="72" height="72" alt="">
  </picture>
</p>

<h1 align="center">Arvol</h1>

<p align="center">在 Home Assistant 的 3D 户型图上开关灯、调亮度。</p>

<p align="center">
  <a href="README.md">English</a> / <strong>简体中文</strong> &emsp;
  <a href="#安装">安装</a> &ensp; <a href="docs/GUIDE.zh-CN.md">使用指南</a> &ensp; <a href="https://github.com/waychane/arvol/releases/latest">更新记录</a>
</p>

![「南窗」的桌面和手机界面，分别显示全屋和房间总控。](docs/screenshots/readme/cards-zh.png)

出门前，点「全屋」就能一次关掉所有已绑定的灯。想把客厅调暗一点，点「客厅」再转动旋钮。只有亮着的可调光灯会跟着变化。也可以选中一盏灯单独调节。

界面跟随 Home Assistant 的语言设置显示中文或英文。你给房间和设备起的名字会保留原样。

从 Home Assistant 侧边栏打开 **Arvol**，在工作台里建好户型，把图上的灯位和家里的灯一一对应。再把 Arvol 卡片加到仪表板上，平时就能用手机、平板或电脑控制灯光。

## 安装

如果已经装过 **House Control** 或 **House Control 3D Floor Plan**（v0.7.1 及更早版本），[直接更新](docs/GUIDE.zh-CN.md#更新与回退)即可。原来的户型、灯光绑定和仪表板卡片都会保留。

<!-- ha-marketplace:exclude-start -->
[![在 Home Assistant Marketplace 中打开 Arvol](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=arvol&category=integration)

Home Assistant 2026.11 及以上版本用 **Marketplace** 安装，更早的版本请[在 HACS 中打开仓库](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=arvol&category=integration)。链接打不开时，可以[手动添加仓库](docs/GUIDE.zh-CN.md#安装)。
<!-- ha-marketplace:exclude-end -->

1. 安装 **Arvol** 集成，然后重启 Home Assistant。
2. 前往[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)，选择 **Arvol**。
3. 刷新页面，用管理员账号从侧边栏打开 **Arvol**。仪表板卡片随集成一起安装。

想先看看效果，可以在首次打开时点「体验示例」。[「南窗」](examples/plans/southlight.json)是一套约 72 平方米的示例户型，七盏灯都在本地模拟。试用时不会保存户型，也不会开关家里的灯。

## 创建自己的户型

[![首次使用时，可以从「南窗」模板、户型文件或平面图开始](docs/screenshots/readme/welcome-zh.png)](docs/screenshots/readme/welcome-zh.png)

| 手头的资料 | 在工作台里怎么选 |
| --- | --- |
| 暂时没有图纸 | 选「以南窗为模板」，在示例的房间布局和灯位基础上修改。 |
| Arvol 户型文件 | 选「导入户型」，打开 [JSON 或 YAML 文件](examples/plans/)，填写新的户型 ID，例如 `my_home`。 |
| 户型平面图 | 选「用 AI 创建」，把提示词和图纸一起发给[支持看图和调用 MCP 工具的 AI 助手](docs/GUIDE.zh-CN.md#根据平面图建模)。 |

看完示例后，点「⋯ → 我的户型」。如果已有户型，再点「新建户型」。

## 从草稿到仪表板

[![在俯视图中切换到白模，核对房间、门窗和朝向](docs/screenshots/readme/white-zh.png)](docs/screenshots/readme/white-zh.png)

1. **核对模型**　在[配置进度](docs/screenshots/readme/guide-zh.png)里点「开始核对」。先看俯视图，检查门窗位置，再切回 3D，转动模型看房间比例。确认无误后点「核对完成」。
2. **配置灯光（可选）**　点「绑定灯光」，在图上选中灯位，再选对应的设备。灯位可以直接添加或拖动。遇到几盏同名的灯，可以在家里[逐灯识别](docs/GUIDE.zh-CN.md#逐灯识别与绑定)。核对后保存。只想看户型时，在「配置进度」里点「稍后再说」。
3. **发布户型**　检查草稿后点「发布户型 → 确认发布」。如果仪表板上已有这个户型的卡片，卡片会自动更新。
4. **添加到仪表板**　选好仪表板和视图，查看[卡片预览](docs/screenshots/readme/dashboard-zh.png)。点「添加卡片」，再点「打开仪表板」。

如果只发布了一个户型，也没设默认户型，下次从侧边栏打开 Arvol 就会直接进入 3D。

手动添加卡片时，在「我的户型」里点户型旁的「⋯」，用菜单里的户型 ID 替换下方的 `my_home`。

```yaml
type: custom:ha-house-control
plan_id: my_home
```

## 文档

| 使用 Arvol | 户型建模 | 项目开发 |
| --- | --- | --- |
| [使用指南](docs/GUIDE.zh-CN.md) | [示例户型](examples/plans/) | [本地开发](docs/GUIDE.zh-CN.md#本地开发) |
| [卡片配置](docs/GUIDE.zh-CN.md#卡片配置) | [建模规范](AI-MODELING.md) | [项目架构](docs/ARCHITECTURE.md) |
| [更新与回退](docs/GUIDE.zh-CN.md#更新与回退) | [户型数据格式](src/model/schema/floorplan.schema.json) | [测试报告](docs/TEST_REPORT.md) |

---

[MIT 许可](LICENSE) / [项目署名](NOTICE.md) / [第三方许可与声明](THIRD_PARTY_NOTICES.md)
