# 按场景选组件与动效

[首页](../README.md) · [安装与迁移](integration.md)

从任务选入口。需要处理提交、焦点或异常时，先看基础组件和交互模块。比较外观时查视觉款式。研究运动参数时打开离线手册的「Anime.js 动效」。

## 实践示例

[完整目录](../catalog/reference-effects.tsv)列出中文名、分类、操作、离线锚点、导出名和单项导入路径。在手册目录中搜索导出名即可定位。下表按 97 个实际入口分组，括号内是模块路径 `@howeg/designkit/reference-effects/` 后的名称。

| 分类 | 数量 | 可以尝试的操作 |
| --- | ---: | --- |
| 操作与反馈 | 68 | `FileActions`（filemenu）用 Shift+F10 打开菜单、上下键选择、Esc 退出。用 `SharedCost`（shared-cost）调整分摊人数 |
| 数据展示 | 10 | `UsageMeter`（quota）用方向键切换标签。用 `FlowDiagram`（mapflow）编辑分支并导出 SVG |
| 输入与验证 | 6 | `RangeBand`（rangeband）调整双端预算，`MentionField`（mention）插入成员 |
| 动效与区块 | 6 | `MotionWorkbench`（workbench）编辑关键帧，`VideoStory`（video-story）滚动切章 |
| 导航与布局 | 5 | `WorkspaceRail`（workspace）切换工作区并搜索目录 |
| 人工智能 | 2 | `LocalChat`（localchat）模拟分段输出与停止，未连接模型服务 |

### 新增的 80 个示例从哪里来

- 59 个原创同类示例对应 Mose 的 80 条参考记录，另 15 条仅关联已有行为。例如 `ConversationBeacons` 模拟状态和静音，省略原参考的流光。
- 15 个原创同类示例涉及 BoardUI。114 条参考中，44 条在已有行为上补充，13 条新增关联，6 条仅复用，51 条受限项只列索引。关联数不等于组件数，单项行为不代表覆盖全部上游变体。
- 4 个工具为活动月历与日程 `ActivityMonth`、离线演示稿 `DeckExport`、可编辑流程图 `FlowDiagram` 和文字对比度检查 `ContrastLab`。另有视频分镜漫游和动画轨道编辑器。
- 源码的 `catalog/` 目录提供 [Mose](../catalog/mose-sources.tsv)、[BoardUI](../catalog/board-sources.tsv) 和[编辑器](../catalog/editor-sources.tsv)三份来源对照表。解压离线手册后，同名表格位于 `index.html` 所在目录。官方编辑器、付费 Kit 和托管服务没有随包提供。

## 基础组件

从 `@howeg/designkit` 具名导入。完整签名见安装包的 `dist/index.d.ts`，在编辑器里对组件名跳转到定义即可查看。

| 任务 | 组件 | 关键约定 |
| --- | --- | --- |
| 填写表单 | `Field`、`Button` | 输入框必填 `label`，用 `hint` 和 `error` 提示。按钮默认 `type="button"`，提交时显式设为 `submit`，忙碌时传 `busy` |
| 打开对话框或搜索命令 | `Dialog`、`CommandPalette` | 调用方保存 `open`，在 `onClose` 中关闭 |
| 比较本地列表 | `DataTable` | 传 `rows`、`columns`、`label` 和稳定的 `rowKey`。列的 `get` 返回排序值，`render` 负责显示 |
| 排列一组条目 | `Sortable` | `items` 为唯一字符串数组，`onChange` 接收新顺序 |
| 跟踪任务和审批 | `TaskProgress`、`ToolCall`、`ActionApproval` | 用 `state` 和 `dispatch` 驱动审批界面，执行权限由业务端校验 |

## 20 个交互示例

下表括号内是 `@howeg/designkit/interactions/` 后的模块名。[交互索引](../catalog/interactions.tsv) 列出完整路径和演示锚点。一个模块可同时提供组件和 Hook。

| 任务 | 入口与选型 |
| --- | --- |
| 搜索与导航 | `CommandMenu` (command) 的命令带 `id`、`label`，再选 `run` 或 `href`。本地模糊匹配用 `useMatches` (fuse) |
| 浮层与反馈 | `FloatingPanel` (tooltip) 用 `placement` 指定首选方向。堆叠通知用 `NoticeStack` 和 `useNotices` (toast) |
| 数值与表格 | `Amount` (number) 负责格式化。分组或控制列时用 `GridTable` (table)，传 `label`、`data`、`columns` |
| 图片与轮播 | `Gallery` (carousel) 的 `onSelect` 从零计数。图片占位用 `PreviewImage` (thumbhash)，头像缺失用 `IdentityAvatar` (avatars) |
| 排序与日期 | 跨列拖放用 `SortBoard` (sortable)，卡片键全局唯一。日期区间或多选用 `DatePicker` (calendar) |
| 表单与会话 | `useValidation` (zod) 校验输入，`VerificationCode` (otp) 收集验证码，`IdleGuard` (idle) 做空闲提示。服务端独立校验验证码和会话期限 |
| 文件传输 | 只选文件用 `FilePicker` (upload)。需要续传时用 `ResumableUpload` (uppy)，提供 Tus 端点和鉴权，刷新后续传需自行处理 |
| 请求与写入 | `RequestScope`、`RequestView` (query) 管理查询。给 `SaveAction` (save) 传 `value` 与异步 `submit(value, signal)`，重试时注意幂等 |
| 恢复与撤销 | 子树渲染失败用 `RecoveryBoundary` (boundary)，编辑快照用 `useHistory` (zundo)。事件和异步错误另行处理 |

## 外观、纹理与动效

| 想试的效果 | 具名导出 | 模块 |
| --- | --- | --- |
| 简洁按钮 | `Button` | `@howeg/designkit/visuals/button-clean` |
| 可暂停的程序纹理 | `TextureEffect`、`textureEffects` | `@howeg/designkit/texture-effects` |
| 可拖动的弹性文字 | `SpringLetters` | `@howeg/designkit/reference-effects/spring` |
| SVG 轮廓变形 | `AnimeSvgMorphto` | `@howeg/designkit/motion/AnimeSvgMorphto` |

给 `TextureEffect` 的 `effect` 传入目录里的 ID，例如 `texture-warp`。用 `paused`、`speed`、`color` 控制播放和颜色。其根元素为按钮，避免放进链接或另一个按钮里。

以下示例把变体交给父组件管理。只需初值时，改用 `defaultVariant="多边形"` 并移除 `variant` 和 `onVariant`。

```tsx
import { useState } from "react"
import { AnimeSvgMorphto } from "@howeg/designkit/motion/AnimeSvgMorphto"
import "@howeg/designkit/styles.css"

export default function ShapeDemo() {
  const [shape, setShape] = useState("多边形")
  return (
    <div className="dk">
      <AnimeSvgMorphto variant={shape} onVariant={setShape} duration={1200} />
    </div>
  )
}
```

解压后打开 `index.html#anime-svg-morphto~1` 可对照多边形预设。查交错网格可搜索 `stagger`，查其他独立效果可看[独立效果索引](../catalog/reference-effects.tsv)。带「全局」标记的操作可能影响同页其他 Anime.js 动画。

## 如何理解数量

- 1.5.0 的实践目录由 17 个增至 97 个。下列教学入口和状态另计。

- 1.3.0 保留的视觉目录有 75 类、128 款 AffectUI 实现，另有 29 个纹理效果。
- 1.4.0 增加 17 个独立参考效果，以及 359 个 Anime.js 教学入口。其中 68 个入口提供 265 个选项，加上 291 个单态入口，共 556 个可定位状态。
- [coverage.tsv](../catalog/coverage.tsv) 的 468 行按文档路径统计，包含索引、API 和编辑器说明。编辑演练使用公开 API，未接入托管编辑器、账号、保存服务或私有 Kit。组件、变体、文档行和重复导出不能相加作为组件总数。
