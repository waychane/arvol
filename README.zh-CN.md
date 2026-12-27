# House Control for Home Assistant

[English](README.md) · **简体中文**

在 Home Assistant 的 3D 户型图上选灯、调光、切换房间。可以直接打开示例，也可以在侧边栏工作台里导入户型，或用支持 MCP 的 AI 客户端从平面图生成草稿。

本项目基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control) 独立移植与扩展，由 waychane 以 MIT 许可维护。

<!-- ha-marketplace:exclude-start -->
[![在你的 Home Assistant 中打开 House Control 的 Marketplace 安装页](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)

Home Assistant 2026.11 及以上版本可点击上方按钮一键安装；旧版 HA 已安装 HACS 的用户请使用 [HACS 入口](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)。
<!-- ha-marketplace:exclude-end -->

<img src="docs/screenshots/controls.png" width="900" alt="示例公寓的 3D 灯位、房间导航和亮度旋钮">

[纯白建筑模型主题](docs/screenshots/theme_architectural.png) · [简约夜间主题](docs/screenshots/theme_night.png) · [160㎡ 不规则大户型](docs/screenshots/apt_160m2_iso.png) · [手机端布局](docs/screenshots/controls-mobile.png) · [经典灯光卡片](docs/screenshots/classic_preview.png) · [开源许可与第三方署名](THIRD_PARTY_NOTICES.md)

---

## 使用灯光面板

- 在户型图上点灯位，或点列表中的灯名来选灯。按电源键或列表开关控制通断。支持调光的灯可以拖动旋钮，松手时发送一次亮度指令。
- 底栏按房间筛选。选择「全部」回到整层，点指南针重置视角。用上方按钮切换立体、俯视和深浅外观。设备有侧边安全区时，可在工作台的「⋯」菜单切换画布宽度。
- 工作台和使用 1.0 格式户型的卡片共用新界面。经典演示卡片保留原有布局。未绑定灯具的已保存户型只展示模型。截图使用公开示例户型和模拟灯态。
- 户型和灯具绑定分别保存在 HA。导入户型不会自动控制设备。图片底图在本地显示，另行发送给 AI 客户端的图片由相应服务处理。

---

## 快速上手

### 第 1 步：安装 House Control（一体化集成）

<!-- ha-marketplace:exclude-start -->
1. 点击页面顶部的 Marketplace 一键安装按钮（旧版 HA 请用 [HACS 入口](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)）；也可以手动在「设置 → Marketplace → 从链接添加」或 HACS（**⋮ → 自定义仓库**）中粘贴 `https://github.com/waychane/ha-house-control`，类型选择 **Integration（集成）**。
2. 下载 / 安装 **House Control** 并重启 Home Assistant。
<!-- ha-marketplace:exclude-end -->
3. 前往 **[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)**，添加 **House Control 3D Floor Plan**。
4. 刷新浏览器，左侧边栏会出现 **House Control**（3D 工作台，仅管理员可见）。

### 第 2 步：在 HA 中开启官方 MCP Server

1. 前往 **设置 → 设备与服务 → 添加集成**，启用 Home Assistant 官方内置的 **Model Context Protocol Server**（`mcp_server`）。
2. 在该集成的 LLM API 选项（或 Assist 助手配置）中勾选 **House Control 3D Floor Plan**。
3. 在你常用的支持视觉和 MCP 的 AI 客户端（如 Claude Desktop、Cursor、Codex 等）中连接你的 Home Assistant MCP Server 地址与长期访问令牌。

### 第 3 步：发户型图给 AI，在侧边栏实时看 3D 成型

1. 打开 HA 侧边栏的 **House Control**，点 **⋯ → 编辑户型**，再选 **复制 AI 提示词**。窄屏上可在编辑工具栏的 **⋯** 菜单中找到它。
2. 在 AI 客户端里粘贴提示词并上传你的住宅户型平面图。
3. AI 会自动调用 `house_control__*` 工具创建草稿、校验几何、查看 2D/3D 预览并迭代修正；**你在 HA 侧边栏工作台里可以实时看到 3D 户型自动刷新**。
4. 直接用自然语言让 AI 继续微调，例如：
   - *“把主卧向右扩大 30 厘米”*
   - *“客厅和阳台之间改成落地推拉门”*
   - *“沙发旋转 90 度，地板全部换成浅橡木”*
5. 也可以在工作台右侧直接微调家具位置/尺寸/角度、叠加本地户型底图做比例校准。满意后点击 **「确认发布」**。

### 第 4 步：一键绑定 HA 灯光并添加到仪表盘

1. 在工作台选择 **⋯ → 编辑户型**，切到 **「设备绑定」** 标签页，点击 **「自动匹配 HA 实体」**，核对 AI 建议的房间 ↔ HA 区域与灯具实体映射，点击 **「保存绑定」**。
2. 打开任意 Home Assistant 仪表盘 → **编辑仪表盘 → 添加卡片** → 搜索 **House Control**。
3. 在可视化配置面板中直接下拉选择刚才发布的户型与视觉主题（无需手写 YAML），点击保存即可开始 3D 控灯！

---

## 在线更新与卸载

### 更新与回退
**升级前请检查仅有草稿的户型。** 如果希望继续在仪表盘预览，请在卡片编辑器中勾选「优先显示未发布草稿」（`show_draft: true`），也可以先在工作台发布户型。指定了 `plan_id` 的卡片默认只读取发布版。开启预览后，有草稿时优先显示草稿。加载失败时不会自动切换到草稿或演示户型。若提示「没有有效绑定」，请在工作台核对当前版本的灯位。

1. 先备份 Home Assistant。通过 **设置 → 更新** 或 HACS 查看此自定义仓库的可用版本。仓库刷新可能需要一些时间。
2. 更新整个集成，重启 HA 并刷新浏览器或重新打开 App。手动安装时，请完整复制 `custom_components/house_control/`，包括 `frontend/shared-*.js`。已安装集成时，无需额外注册独立卡片。
3. 如需回退，恢复上一版完整集成和匹配的升级前备份。先保留升级后新增的户型编辑，以免恢复备份时丢失。

**自行调用 MCP 的用户**请先读取户型的 `metadata.revision`。替换已有户型的完整草稿时，HA 需要 `expected_revision`，独立 Node MCP 需要 `expectedRevision`。遇到 `REVISION_CONFLICT` 时重新读取并合并修改。

### 卸载
1. 在 **设置 → 设备与服务** 中删除 **House Control 3D Floor Plan** 集成。
2. 在 HACS / Marketplace 中卸载 **House Control**（或删除 `/config/custom_components/house_control`）。
3. 重启 Home Assistant。

---

<details>
<summary>高级 / 开发者选项：离线本地预览、手动 YAML 配置与独立 Node MCP Server</summary>

### 手动 YAML 卡片配置
从可视化选择器添加卡片时，默认显示 72㎡ 的虚构户型[「南窗」](examples/plans/southlight.json)。七个灯位都在本地模拟，调光不会向 HA 发送控制指令。工作台没有已保存户型时也会显示这套示例。用它新建草稿会复制户型和灯位，演示亮度不会写入草稿。

```yaml
type: custom:ha-house-control
sample: southlight
```

未指定户型或示例的旧卡片保留经典布局和原有六个灯位 ID。内联 `plan:` 配置继续有效。指定 `plan_id` 后优先加载已保存的户型，读取失败时也不会切换到示例。在可视化编辑器中切换户型后，如需预览新户型的草稿，请重新勾选「优先显示未发布草稿」。

显示已保存的户型时，可参考以下配置。

```yaml
type: custom:ha-house-control
plan_id: my_home        # 加载 House Control 集成保存的户型
title: 我的住宅          # 可选覆盖标题
theme: natural          # natural | architectural | night
view_mode: isometric    # isometric | top
low_quality: false      # 老旧平板可设为 true
show_draft: false       # true 时优先显示未发布草稿
```

### 本地离线 Studio 预览与构建测试（需要 Node.js 22.12+ 与 Python 3.12+）

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
python3 -m http.server 8080
```

打开 `http://localhost:8080/studio.html` 进入离线工作台，内置「南窗」和 50㎡、100㎡、160㎡ 共四套户型。打开 `http://localhost:8080/preview.html` 体验「南窗」卡片，或访问 `http://localhost:8080/preview.html?classic=1` 查看经典卡片。

如需在 HA 之外使用户型引擎，可运行 `npm run build:core` 和 `npm run test:core`。只处理户型数据时使用 `build/core/index.js`，需要 3D 画面和控制界面时使用 `build/core/web.js`。两者均可单独加载，详见[引擎接口](docs/ARCHITECTURE.md#engine-entry-points)。

[灯光接口示例](docs/ARCHITECTURE.md#light-adapters)演示了如何用一盏本地模拟灯验证跨房间同步、调光和离线处理，无需连接真实设备。

### 独立 Node MCP Server（无 HA 环境开发调试用）
仓库同时保留了面向无 HA 环境的独立 stdio / 本机 HTTP MCP Server（`mcp/server.js`，含 42 个工具与 4 个资源）：

```sh
node mcp/server.js --data-dir ./.house-control-data
# 或鉴权本机 HTTP 模式：
HOUSE_CONTROL_MCP_TOKEN="replace-with-strong-secret" node mcp/server.js --http --port 3141
```

</details>

---

## 文档与参考

- [`AI-MODELING.md`](AI-MODELING.md) — 面向 AI Agent 的完整建模规范与二次开发指南
- [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) — 可直接复制的中英文 AI 建模与局部修改提示词
- [`src/model/schema/floorplan.schema.json`](src/model/schema/floorplan.schema.json) — JSON Schema Draft 2020-12
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — 系统架构、HA LLM/MCP API 与 WebSocket 接口文档
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — 自动化测试报告、三套基准户型截图与 P2 规划
- [`southlight.json`](examples/plans/southlight.json) — 默认示例「南窗」72㎡（JSON）
- [`examples/plans/`](examples/plans/) — 50㎡ / 100㎡ / 160㎡ 虚构基准户型（JSON、YAML、二维示意图）
- [`NOTICE.md`](NOTICE.md) 与 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — 开源许可与第三方署名清单

## 许可

[MIT](LICENSE) · House Control 原项目 © 2026 0xProbability · Home Assistant 移植与 AI 3D 建模系统 © 2026 waychane · Three.js © 2010–2026 three.js authors.
