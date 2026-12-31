# Arvol 使用指南

[返回首页](../README.zh-CN.md) &emsp; [English](GUIDE.md) / **简体中文**

管理员从侧边栏打开 **Arvol**，就能在工作台（Arvol Studio）里创建户型、核对模型、绑定灯光。发布后，家人可以直接用仪表板上的 **Arvol 卡片**看户型、开关灯、调亮度。户型和灯光绑定都保存在 Home Assistant 里。

[安装](#安装) &ensp; [打开工作台](#打开工作台) &ensp; [根据平面图建模](#根据平面图建模) &ensp; [仪表板](#仪表板卡片) &ensp; [卡片配置](#卡片配置) &ensp; [更新](#更新与回退) &ensp; [开发](#本地开发)

## 安装

<!-- ha-marketplace:exclude-start -->
Home Assistant 2026.11 及以上版本用 [Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=arvol&category=integration) 安装，更早的版本用 [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=arvol&category=integration)。

如果链接打不开，前往「设置 → Marketplace → 从链接添加」或「HACS → ⋮ → 自定义仓库」，粘贴下方的仓库地址。如果需要指定类别，选 **Integration（集成）**。

```text
https://github.com/waychane/arvol
```
<!-- ha-marketplace:exclude-end -->

1. 安装 **Arvol**。如需手动安装，下载[发布包](https://github.com/waychane/arvol/releases/latest)并解压，将 `custom_components/house_control` 整个文件夹复制到 `/config/custom_components/` 下。请保留 `frontend/` 中的所有脚本。
2. 重启 Home Assistant，前往[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)，搜索并添加 **Arvol**。
3. 刷新页面或重新打开 App。管理员可以在侧边栏看到 **Arvol**。卡片随集成一起安装，无需另加前端资源。

## 打开工作台

从侧边栏打开 Arvol 时，工作台会先找默认户型。点「我的户型」中户型旁的「⋯」，就能设置或取消默认户型。这个选择只对当前浏览器里的 Home Assistant 账号生效。

如果打开的是某个户型的专属链接，工作台会直接显示该户型。

| 没有设置默认户型时 | 打开后的界面 |
| --- | --- |
| 还没有户型 | 进入创建页，可以先体验示例或直接创建草稿 |
| 只发布了一个户型，即使另有草稿 | 直接打开已发布的 3D 户型图 |
| 只有草稿，或已发布多个户型 | 打开「我的户型」 |
| 读取失败 | 连接恢复后点「重试」 |

从 3D 界面返回时，点「⋯ → 我的户型」。要继续查看某个户型，点「打开 3D」。要再建一套，点「新建户型」。

- 「体验示例」只在本地模拟七盏灯，不会保存户型。选「以南窗为模板」并确认名称和 ID 后，工作台才会创建独立草稿。
- 「导入户型」支持不超过 2 MiB 的 Arvol 文件（JSON 或 YAML）。如果想保留原户型，导入时请用新的 ID。
- **编辑器里的「导入到草稿」会在确认后替换当前草稿。** 如需保留原稿，请先导出副本。

## 根据平面图建模

已有模型，只想对照原图检查时，点「编辑户型 → 对照户型图 → 选择户型图片」。切到俯视图，调整底图的大小和透明度，让墙线对齐。底图只在当前浏览器中显示。

要让 AI 根据图纸建模，请先确认使用的 AI 助手能看图，也能调用 MCP 工具。

1. 在「设置 → 设备与服务」里添加 Home Assistant 官方的 **Model Context Protocol Server**，在 LLM API 选项中勾选 **Arvol**。
2. 将 AI 助手连到这台 MCP 服务器，确认工具列表中有 `house_control__get_guide`。创建和修改草稿需要管理员权限。
3. 在工作台选「用 AI 创建」，复制提示词，连同图纸一起发给 AI 助手。如果图纸上没标尺寸，尽量提供一面墙的实际长度作为参照。
4. 打开「我的户型 → 配置进度」，对照原图检查草稿。发布前，重点核实估算的尺寸和 AI 拿不准的地方。灯光绑定需要在工作台里另行确认。

你选用的 AI 服务会收到图纸。AI 助手也能通过 MCP 工具读取 Home Assistant 里的楼层、区域和实体信息。体验示例、套用模板、导入文件和手动编辑都不需要 AI。

## 核对与发布

![工作台并排显示当前草稿和五步配置进度](screenshots/readme/guide-zh.png)

1. **核对模型**　点「开始核对」。先在俯视图里检查门窗和隔墙，再切回 3D，转动模型看房间比例和家具间距。确认无误后点「核对完成」。白模只在核对和编辑时可用。
2. **配置灯光（可选）**　点「绑定灯光」，为图上的灯位选择设备。只想看户型时，点「稍后再说」。
3. **发布户型**　点「发布户型 → 确认发布」。首次发布后，还需要把卡片添加到仪表板。以后重新发布时，显示发布版的卡片会自动更新。

浏览器会记住你核对过哪个版本，以及是否跳过了灯光配置。修改草稿后，需要重新核对。要继续改草稿，可以从「我的户型」点「编辑」或「配置进度」。

### 逐灯识别与绑定

在「配置进度」里点「绑定灯光」，也可以从编辑器打开「设备绑定」。

1. **先选区域。** 在「房间与区域」里确认每个房间对应的 Home Assistant 区域。点「自动匹配」只会填入空位，手动选择或清空的灯位会保留。同名且无法区分的灯具会留空。没分配区域的灯具，只有完整名称能唯一对应时才会出现提示。
2. **同名灯具逐个确认。** 在家里点「逐灯识别」，选一盏灯，核对实体 ID。点「识别这盏灯 → 确认识别一次」后，灯具可能会短暂闪烁。看到哪盏灯响应，就选对应的灯位，点「填入灯位」。还要认下一盏，可以点「填入并继续」。切换灯具不会触发识别。没有可用的识别按钮时，请手动选择，Arvol 不会尝试开关灯。
3. **核对修改。** 检查新增、更换和解除的绑定。两个灯位选了同一个设备时，先确认它们是否共用回路。跨区域、选到开关或特殊用途的灯具时，也要再核对一次。点「返回修改」会保留当前选择。
4. **保存绑定。** 保存不会改变灯光状态。工作台和已发布的卡片会立即使用新绑定，无需重新发布户型。要解绑，选「未绑定」，再核对并保存。

如果另一台设备先保存了修改，工作台会保留你当前的选择并提示同步。重新载入会放弃尚未保存的选择，请先记下需要保留的灯位。

## 仪表板卡片

![预览发布版，选择目标仪表板、视图和卡片外观](screenshots/readme/dashboard-zh.png)

点「添加到仪表板」，选好仪表板和视图，调整初始视角和外观。预览时不会控制家里的设备。确认后点「添加卡片」，再点「打开仪表板」查看效果。

也可以在 Home Assistant 里点「编辑仪表板 → 添加卡片 → Arvol」。

- **管理卡片**　在工作台里可以调整外观或移除卡片。移除卡片不会删除户型。原先优先显示草稿的卡片，在这里保存后会改为显示发布版。
- **已有卡片**　工作台会检查所选仪表板上是否已经有这个户型。如果卡片嵌在其他卡片里，或有多张卡片显示同一户型，请直接在 Home Assistant 里编辑。
- **手动添加**　管理员可以从工作台直接保存卡片，前提是仪表板采用存储模式，且工作台支持当前布局。使用 YAML 仪表板或不支持的布局时，点「手动添加 → 复制 YAML」，将配置粘贴到相应视图。

Home Assistant 每次都会保存整份仪表板配置，请避免多人同时编辑。如果工作台提示无法确认保存结果，先查看仪表板，再点「重新载入」，以免重复添加。

### 使用灯光面板

点图上的灯位或列表里的灯名，按电源键开关灯。也可以直接用列表里的开关。选中支持调光的灯后，转动旋钮，松手时亮度才会改变。

点底部的房间名，只看这个房间的灯。点「全部」回到整层。工具栏可以切换 3D 和俯视图，也能更换外观。要恢复初始视角，点指南针。

如果屏幕侧边有留白，可从工作台的「⋯」菜单调整画布宽度。如果模型无法显示，请检查浏览器是否支持 WebGL 2。

## 卡片配置

在「我的户型」里点户型旁的「⋯」，用菜单里的户型 ID 替换下方的 `my_home`。只需填写前两行。

```yaml
type: custom:ha-house-control
plan_id: my_home
title: 我的家
theme: natural
view_mode: isometric
low_quality: false
show_draft: false
```

| 选项 | 作用 |
| --- | --- |
| `title` | 自定义卡片标题。 |
| `theme` | `natural` 为自然外观，`night` 为夜间外观。旧卡片设置的 `architectural` 在日常控制时会显示为自然外观。 |
| `view_mode` | `isometric` 为 3D 斜俯视，`top` 为俯视图。 |
| `low_quality` | 如果转动模型时卡顿，可以设为 `true`，降低渲染质量。 |
| `show_draft` | 设为 `true` 后，有草稿时优先显示草稿。**显示草稿的卡片仍能控制已绑定的真实设备。** |

卡片默认显示已发布的户型。如果只有草稿，请先发布，或在卡片编辑器里勾选「优先显示未发布草稿」。在可视化编辑器里切换户型后，需要重新勾选。

如果卡片提示「没有有效绑定」，请在工作台检查当前版本的灯位是否绑定了正确的灯具。

要在仪表板上试用「南窗」和模拟灯光，只需以下两行。

```yaml
type: custom:ha-house-control
sample: southlight
```

同时填写 `plan_id` 和 `sample` 时，卡片会读取 `plan_id` 指定的户型。即使读取失败，也不会自动切换到示例。旧卡片仍支持在 `plan:` 中直接填写户型数据。没有指定户型或示例的卡片会保留经典布局和原有的六个灯位 ID。

## 管理户型

在「我的户型」里点户型旁的「⋯」，可以重命名、复制、导出或删除户型。

- 重命名不会改变户型 ID。重新发布后，仪表板上显示发布版的卡片才会更新名称。
- 复制会创建一份独立草稿，不会复制灯光绑定。
- 导出的草稿和发布版文件都不含设备绑定。

**删除户型会永久删除草稿、发布版、历史版本和绑定记录。** 仪表板上的卡片仍会保留，建议先移除卡片或为它们重新选择户型。

## 更新与回退

旧版可能显示 **House Control** 或 **House Control 3D Floor Plan**。直接更新原集成即可。Arvol 沿用集成标识 `house_control`、卡片类型 `custom:ha-house-control` 和资源文件 `ha-house-control.js`。原有户型、灯光绑定和仪表板 YAML 都无需修改。

先备份 Home Assistant，再从「设置 → 更新」或 HACS 检查更新。更新整个集成后重启 Home Assistant，刷新页面或重新打开 App。

如果需要回退，请先备份升级后做的改动，再恢复上一版集成和升级前的备份。

卸载时，先在「设置 → 设备与服务」中移除 **Arvol**，再从 Marketplace 或 HACS 卸载 Arvol。手动安装的用户可移除对应的集成目录。最后重启 Home Assistant。

## 本地开发

本地构建和测试使用 Node.js 22.12+ 和 Python 3.12+。在仓库根目录运行以下命令。

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
python3 -m http.server 8080 --bind 127.0.0.1
```

打开[离线工作台](http://127.0.0.1:8080/studio.html)、[南窗卡片](http://127.0.0.1:8080/preview.html)或[经典卡片](http://127.0.0.1:8080/preview.html?classic=1)。[示例目录](../examples/plans/)里还有 50、100 和 160 ㎡ 的测试户型。

如果要单独使用户型引擎，运行 `npm run build:core` 和 `npm run test:core`。只处理数据时用 `build/core/index.js`，需要渲染和控制界面时用 `build/core/web.js`。详见[引擎接口](ARCHITECTURE.md#engine-entry-points)和[灯光接口示例](ARCHITECTURE.md#light-adapters)。

### 独立 Node MCP 服务

[Node 服务](../mcp/server.js)使用独立的存储和工具名。[示例提示词](../src/ai/examples/prompts.md)适用于这个服务。在 Home Assistant 中建模时，请使用工作台里的「一键复制提示词」。

```sh
node mcp/server.js --data-dir ./.house-control-data
```

如需本机 Streamable HTTP 模式，将环境变量 `HOUSE_CONTROL_MCP_TOKEN` 设为至少 12 个字符的令牌，然后运行 `node mcp/server.js --http --port 3141`。请勿将令牌提交到仓库。

替换草稿前先读取 `metadata.revision`。在 HA 中传入 `expected_revision`，在 Node 中传入 `expectedRevision`。遇到 `REVISION_CONFLICT` 时，重新读取户型并合并修改。
