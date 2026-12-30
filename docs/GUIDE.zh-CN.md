# Arvol 使用指南

[返回首页](../README.zh-CN.md) · [English](GUIDE.md) · **简体中文**

管理员可以从侧边栏打开 **Arvol**，在工作台（Arvol Studio）里创建、核对和发布户型。日常看户型、开关灯、调亮度，用仪表板上的 **Arvol 卡片**就可以。两处共用保存在 Home Assistant 里的户型和灯光绑定。

[安装](#安装) · [打开工作台](#打开工作台) · [根据平面图建模](#根据平面图建模) · [仪表板](#仪表板卡片) · [卡片配置](#卡片配置) · [更新](#更新与回退) · [开发](#本地开发)

## 安装

<!-- ha-marketplace:exclude-start -->
Home Assistant 2026.11 及以上版本可用 [Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=arvol&category=integration)，更早的版本可用 [HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=arvol&category=integration)。如果链接无法打开，前往「设置 → Marketplace → 从链接添加」或「HACS → ⋮ → 自定义仓库」，粘贴下方地址。需要选择类别时，选 **Integration（集成）**。

```text
https://github.com/waychane/arvol
```
<!-- ha-marketplace:exclude-end -->

1. 安装 Arvol。如果选择手动安装，下载[发布包](https://github.com/waychane/arvol/releases/latest)，把包内 `custom_components/` 下的 `house_control` 文件夹完整复制到 `/config/custom_components/` 下，包括 `frontend/` 下的共享脚本。
2. **重启 Home Assistant。** 前往[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)，搜索并添加 **Arvol**。
3. 刷新浏览器或重新打开 App。管理员可以在侧边栏看到 **Arvol**。集成会自动注册前端资源，无需单独安装卡片。

## 打开工作台

通过指定户型的链接进入时，工作台优先打开该户型。从侧边栏进入时，工作台会查找当前浏览器为这个 HA 账号保存的默认户型。可在「我的户型 → ⋯」中设置或取消默认户型。

| 没有设置默认户型时 | 打开后的界面 |
| --- | --- |
| 还没有户型 | 创建页，可以体验示例，或选择三种方式之一创建草稿 |
| 只有一个已发布户型，即使另有草稿 | 直接进入发布版的 3D 控制界面 |
| 只有草稿，或有多个已发布户型 | 我的户型 |
| 读取失败 | 连接恢复后点「重试」 |

在 3D 界面点「⋯ → 我的户型」。如果已经保存过户型，再点「新建户型」回到创建页。「体验示例」只在本地模拟七盏灯。选择「以南窗为模板」，确认名称和 ID 后才会创建独立草稿。

创建页的「导入户型」支持最大 2 MiB 的 Arvol JSON 或 YAML 文件。使用新 ID 可以保留原有户型。**编辑器内的「导入到草稿」会在确认后替换当前草稿。** 如果两份都要保留，建议先导出一份副本。

## 根据平面图建模

如果只是想把图纸和已有模型叠在一起看，打开「编辑户型 → 对照户型图 → 选择户型图片」，调节缩放和透明度，让墙线对齐。底图只在当前浏览器中显示。

如果想让 AI 照着图纸建模，需要一个支持识别图片和调用 MCP 工具的客户端。

1. 在「设置 → 设备与服务」里添加 Home Assistant 官方的 **Model Context Protocol Server**。在它的 LLM API 选项中勾选 **Arvol**。
2. 将客户端连接到这台服务器，确认能看到 `house_control__get_guide` 工具。创建和修改草稿需要管理员权限。
3. 在工作台选择「用 AI 创建 → 一键复制提示词」。把提示词和图纸一起发给客户端。图纸没有尺寸标注时，最好再提供一段已知的墙长。
4. 从「我的户型 → 配置进度」打开草稿。发布前核对估算尺寸和存疑的空间，灯光绑定在工作台里确认保存。

你发送的图纸会交给所选的 AI 服务处理。客户端也可以通过工具读取 HA 中的楼层、区域和实体信息。体验示例、使用模板、导入文件和手动编辑都不需要 AI。

## 核对与发布

![工作台并排显示当前草稿和五步配置进度](screenshots/readme/guide-zh.png)

- **核对模型。** 点「开始核对」，切换俯视图和 3D 视图，检查门窗、隔墙和空间比例。白模只在核对和编辑时提供。浏览器会记住当前版本的核对和跳过记录，修改草稿后需要重新核对。
- **绑定灯光。** 点「绑定灯光 → 自动匹配 HA 区域/灯具」，逐项核对后再点「确认并保存绑定」。灯光绑定和户型分开保存，可能立即影响正在使用的控制界面。只想展示模型时，看到「稍后再说」就可以跳过这一步。
- **发布户型。** 引用发布版的卡片会同步更新。首次发布后，还需要把卡片添加到仪表板。以后有新的草稿，可以从「编辑」或「配置进度」打开。

## 仪表板卡片

![预览发布版，选择目标仪表板、视图和卡片外观](screenshots/readme/dashboard-zh.png)

点「添加到仪表板」，选择可编辑的仪表板和视图，再设置初始视角和外观。这个对话框里的预览不会发送设备指令。点「添加卡片 → 打开仪表板」即可查看。也可以在 HA 中选择「编辑仪表板 → 添加卡片 → Arvol」。

- 「管理卡片」可以更改显示设置或移除卡片，户型仍会保留。如果原卡片优先显示草稿，在这里保存后会改为显示发布版。
- 工作台会检查所选仪表板中是否已有该户型的卡片。遇到嵌套卡片或同一户型的多张卡片，请在 HA 中编辑。使用 YAML 仪表板或不支持的布局时，点「手动添加 → 复制 YAML」，将配置粘贴到相应视图。
- 直接保存需要管理员权限，且仪表板采用存储模式和受支持的布局。HA 会保存整份仪表板配置，请避免多人同时编辑。若工作台无法确认保存结果，先检查仪表板并重新载入，再决定是否重试。

### 使用灯光面板

点灯位或灯名选灯，用电源键或列表开关控制通断。支持调光的灯可以转动旋钮，松手时发送亮度指令。点底部的房间名筛选灯具，选「全部」回到整层。点指南针重置视角，用工具栏切换 3D、俯视图和深浅外观。

设备有侧边安全区时，可从工作台的「⋯」菜单调整画布宽度。如果模型无法显示，请检查浏览器是否支持 WebGL 2。

## 卡片配置

在「我的户型」里点户型旁的「⋯」，把 `my_home` 换成菜单里显示的户型 ID。前两行必填，其余选项可以省略。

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
| `low_quality` | 性能较弱的设备可设为 `true`，降低渲染负担。 |
| `show_draft` | 设为 `true` 后，有草稿时优先显示草稿。**显示草稿的卡片仍能控制已绑定的真实设备。** |

指定户型 ID 后，卡片默认读取发布版。如果只有草稿，请先发布，或在卡片编辑器勾选「优先显示未发布草稿」。在可视化编辑器中切换户型后，需要重新勾选。如果卡片提示「没有有效绑定」，请在工作台检查当前版本的灯位和绑定关系。

只想在仪表板上体验「南窗」和模拟灯光时，使用下面这份完整配置。

```yaml
type: custom:ha-house-control
sample: southlight
```

`plan_id` 优先于示例，读取失败时也不会切换到示例。旧卡片仍支持内联 `plan:` 配置。没有指定户型或示例的卡片会保留经典布局和原有的六个灯位 ID。

## 管理户型

打开「我的户型 → ⋯」可以重命名、复制、导出或删除户型。重命名保留原 ID，重新发布后，使用发布版的卡片才会更新名称。复制会生成不带灯光绑定的独立草稿。导出草稿或发布版时，文件中也不包含设备绑定。

**删除户型会永久移除草稿、发布版、历史版本和绑定记录。** 仪表板上的关联卡片仍会保留，建议先移除卡片或为它们重新选择户型。

## 更新与回退

旧版可能显示 **House Control** 或 **House Control 3D Floor Plan**。直接更新原集成即可。Arvol 沿用集成标识 `house_control`、卡片类型 `custom:ha-house-control` 和资源文件 `ha-house-control.js`。原有户型、灯光绑定和仪表板 YAML 都无需修改。

先备份 Home Assistant，再从「设置 → 更新」或 HACS 检查更新。更新整个集成后重启 Home Assistant，刷新浏览器或重新打开 App。如需回退，先保留升级后新增的编辑，再恢复上一版集成和匹配的升级前备份。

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

在 HA 之外使用户型引擎时，运行 `npm run build:core` 和 `npm run test:core`。只处理数据可使用 `build/core/index.js`，需要渲染和控制界面时使用 `build/core/web.js`。详见[引擎接口](ARCHITECTURE.md#engine-entry-points)和[灯光接口示例](ARCHITECTURE.md#light-adapters)。

### 独立 Node MCP 服务

[Node 服务](../mcp/server.js)使用独立的存储和工具名。[示例提示词](../src/ai/examples/prompts.md)适用于这个服务。在 Home Assistant 中建模时，请使用工作台里的「一键复制提示词」。

```sh
node mcp/server.js --data-dir ./.house-control-data
```

如需本机 Streamable HTTP 模式，将环境变量 `HOUSE_CONTROL_MCP_TOKEN` 设为至少 12 个字符的令牌，然后运行 `node mcp/server.js --http --port 3141`。请勿将令牌提交到仓库。

替换草稿前先读取 `metadata.revision`。在 HA 中传入 `expected_revision`，在 Node 中传入 `expectedRevision`。遇到 `REVISION_CONFLICT` 时，重新读取户型并合并修改。
