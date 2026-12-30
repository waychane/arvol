# House Control for Home Assistant

[English](README.md) · **简体中文**

在 Home Assistant 的 3D 户型图上选灯、调光、切换房间。可以直接打开示例，也可以在侧边栏工作台里导入户型，或用支持 MCP 的 AI 客户端从平面图生成草稿。

本项目基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control) 独立移植与扩展，由 waychane 以 MIT 许可维护。

<!-- ha-marketplace:exclude-start -->
[![在你的 Home Assistant 中打开 House Control 的 Marketplace 安装页](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)

Home Assistant 2026.11 及以上版本可点击上方按钮安装。旧版 HA 已安装 HACS 的用户请使用 [HACS 入口](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)。
<!-- ha-marketplace:exclude-end -->

<img src="docs/screenshots/controls.png" width="900" alt="示例公寓的 3D 灯位、房间导航和亮度旋钮">

[核对用白模](docs/screenshots/theme_architectural.png) · [简约夜间主题](docs/screenshots/theme_night.png) · [160㎡ 不规则大户型](docs/screenshots/apt_160m2_iso.png) · [手机端布局](docs/screenshots/controls-mobile.png) · [经典灯光卡片](docs/screenshots/classic_preview.png) · [开源许可与第三方署名](THIRD_PARTY_NOTICES.md)

---

## 使用灯光面板

- 在户型图上点灯位，或点列表中的灯名来选灯。按电源键或列表开关控制通断。支持调光的灯可以拖动旋钮，松手时发送一次亮度指令。
- 底栏按房间筛选。选择「全部」回到整层，点指南针重置视角。用上方按钮切换立体、俯视和深浅外观。设备有侧边安全区时，可在工作台的「⋯」菜单切换画布宽度。
- 工作台和使用 1.0 格式户型的卡片共用新界面。经典演示卡片保留原有布局。未绑定灯具的已保存户型只展示模型。截图使用公开示例户型和模拟灯态。
- 户型和灯具绑定分别保存在 HA。导入户型不会自动控制设备。图片底图在本地显示，另行发送给 AI 客户端的图片由相应服务处理。

---

## 快速上手

[首次使用](docs/screenshots/setup-welcome.png) · [我的户型](docs/screenshots/setup-library.png) · [配置进度](docs/screenshots/setup-guide.png) · [仪表板卡片](docs/screenshots/setup-dashboard.png)

### 第 1 步　安装 House Control

<!-- ha-marketplace:exclude-start -->
1. 点击页面顶部的 Marketplace 一键安装按钮（旧版 HA 请用 [HACS 入口](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)）。也可以手动在「设置 → Marketplace → 从链接添加」或 HACS（**⋮ → 自定义仓库**）中粘贴 `https://github.com/waychane/ha-house-control`，类型选择 **Integration（集成）**。
2. 下载 / 安装 **House Control** 并重启 Home Assistant。
<!-- ha-marketplace:exclude-end -->
3. 前往 **[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)**，添加 **House Control 3D Floor Plan**。
4. 刷新浏览器，左侧边栏会出现 **House Control**（3D 工作台，仅管理员可见）。

### 第 2 步　体验示例或创建草稿

从侧边栏打开 **House Control** 时，工作台会优先打开当前浏览器和 HA 账号设置的默认户型。如果没有设置默认户型，且只有一个已发布户型，就会直接进入它的 3D 控制界面。其他草稿不影响自动打开。日常控制使用发布版，进入 **编辑** 或 **配置进度** 时会读取最新草稿。

未设默认户型时，如果有多个已发布户型，或只有草稿，工作台会显示 **我的户型**。在 3D 界面点 **⋯ → 我的户型 → 新建户型** 可以重新打开创建页。通过指定户型的链接进入时，以链接为准。

还没有户型时，工作台会打开创建页。点 **体验示例** 可试用约 72 ㎡ 的虚构户型[「南窗」](examples/plans/southlight.json)。七盏灯均为本地模拟，体验时不会保存户型或控制真实设备。

创建自己的户型时，可任选一种方式。

- **以南窗为模板**　复制户型和灯位，填写名称和未使用过的户型 ID，例如 `my_home`，创建草稿。
- **导入户型**　打开 House Control 格式的 JSON 或 YAML 文件，选择新的 ID，保留已有户型。
- **用 AI 创建**　只有这条路径需要 MCP。在 HA 的 **设置 → 设备与服务** 中添加官方 **Model Context Protocol Server**，启用 **House Control 3D Floor Plan** 这个 LLM API，再连接支持图像识别的 MCP 客户端。把工作台提供的提示词和户型图一起发给客户端，它可以调用 `house_control__*` 工具创建和校验草稿。建模时可在工作台查看进度。

### 第 3 步　核对模型、绑定灯光和发布户型

从 **我的户型 → 配置进度** 可以继续上次的配置。浏览器会记住当前版本的核对和跳过记录，草稿有新版本时需要重新核对。

1. 点 **开始核对**。切到俯视检查房间和门窗，旋转模型检查家具间距与空间比例。**白模** 只在核对和编辑时提供。需要叠加本地底图或校准比例时，点 **编辑户型**。核对当前版本后，点 **确认已核对**。
2. 点 **绑定灯光 → 自动匹配 HA 区域/灯具**，逐项核对区域和灯具，再点 **确认并保存绑定**。绑定单独保存，可能立即影响已在使用的灯光控制。只想展示模型，可以点 **稍后再说**。
3. 点 **发布户型** 并确认。显示该户型发布版的卡片会同步更新。首次发布后，还需要把卡片添加到仪表板。

### 第 4 步　把发布版添加到仪表板

1. 从配置进度点 **添加到仪表板**，选择可编辑的仪表板和视图，设置初始视角（3D 斜俯视或俯视）和默认外观（自然或夜间）。这里的预览不会发送设备指令。
2. 点 **添加卡片 → 打开仪表板**。以后可以从 **管理卡片** 调整显示设置或移除卡片，户型会保留。工作台会检查同一仪表板上是否已有该户型，避免重复添加。如果原卡片优先显示草稿，在这里保存更改后会切换到发布版。
3. 直接保存需要管理员权限，且仪表板采用 HA 存储模式并使用受支持的布局。遇到 YAML 仪表板或不支持的布局，可点 **手动添加 → 复制 YAML**，粘贴到相应的仪表板配置中。嵌套卡片或同一户型的多张卡片，请在 HA 中编辑。HA 每次会保存整份仪表板配置，请避免多人同时编辑。若保存结果无法确认，先检查仪表板并重新载入。

也可以在 HA 中选择 **编辑仪表板 → 添加卡片 → House Control**，在可视化编辑器里选择已发布户型。

### 管理已有户型

**我的户型** 会显示每套户型的缩略图、发布状态和绑定数量。在 **⋯** 菜单里，可为当前浏览器中的 HA 账号设置默认户型、重命名、复制为不带绑定的独立草稿，也可以导出不含灯光绑定的草稿或发布版。重命名保留原 ID，重新发布后使用发布版的卡片才会更新。

**删除户型会永久移除草稿、发布版、历史版本和绑定记录。** 关联的仪表板卡片仍会保留，建议先移除卡片或为它们重新选择户型。

---

## 在线更新与卸载

从 v0.7.0 起，原先配置为 `theme: architectural` 的卡片在日常控制时会使用自然外观，无需改动已有 YAML。

### 更新与回退
**升级前请检查仅有草稿的户型。** 如果希望继续在仪表板预览，请在卡片编辑器中勾选「优先显示未发布草稿」（`show_draft: true`），也可以先在工作台发布户型。指定了 `plan_id` 的卡片默认只读取发布版。开启预览后，有草稿时优先显示草稿。加载失败时不会自动切换到草稿或演示户型。若提示「没有有效绑定」，请在工作台核对当前版本的灯位。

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
如需在仪表板上体验「南窗」示例和模拟灯光，可使用以下配置。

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
theme: natural          # natural | night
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

打开 `http://localhost:8080/studio.html` 进入离线工作台，内置示例为「南窗」。需要查看 50 ㎡、100 ㎡ 或 160 ㎡ 基准户型时，可从 [examples/plans/](examples/plans/) 导入对应文件。打开 `http://localhost:8080/preview.html` 体验「南窗」卡片，或访问 `http://localhost:8080/preview.html?classic=1` 查看经典卡片。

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
