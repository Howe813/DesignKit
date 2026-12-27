# 接入、升级与维护

[首页与最小示例](../README.md) · [按场景选组件](catalog.md) · [Releases](https://github.com/Howe813/DesignKit/releases/tag/v1.5.0)

## 选择样式入口

- **React 页面**在应用入口导入一次 `@howeg/designkit/styles.css`，给内容容器加 `className="dk"`。该样式表已包含令牌。
- **只取变量**时用 `@howeg/designkit/tokens.css`。文字与底色可成对使用 `--dk-text` 和 `--dk-bg`，按钮使用 `--dk-action` 和 `--dk-on-action`。
- **跨栈读取**用 `@howeg/designkit/tokens.json`。先把 `light`、`dark` 中指向 `base` 的键解析为值。静态 HTML 可参考离线包的 `native.html`，交互逻辑需要由应用实现。

未显式设置主题时跟随系统。将 `data-theme="light"` 或 `data-theme="dark"` 放在 `<html>` 上，让挂载到页面其他位置的浮层也能继承。

## 让视频和本机版本正常工作

**离线手册**请保留与 `index.html` 同级的 `media/`。在「视频分镜漫游」中滚动画面，或聚焦画面后按 ←、→ 切章，Home、End 跳到首尾。手机可点章节按钮。容器宽度不超过 600 CSS 像素且提供了竖轨时使用竖版。开启减动或视频加载失败时，组件优先使用对应章节的静态图。

**安装 TGZ 后**，默认路径相对当前页面解析。若应用将 `public/` 映射到站点根目录，将 `node_modules/@howeg/designkit/public/media/` 中的两段 MP4 和六张 JPG 复制到应用的 `public/media/`。下例适用于根路径提供静态资源的应用，嵌套部署请将 `/media/` 改成实际公开路径。自定义横轨时需另传竖轨才能自动切换。

```tsx
import { VideoStory } from "@howeg/designkit/reference-effects/video-story"
import "@howeg/designkit/styles.css"

function track(name: "wide" | "portrait") {
  return {
    src: `/media/${name}.mp4`,
    posters: [0, 1, 2].map(i => `/media/${name}${i}.jpg`)
  }
}

export default function Eclipse() {
  return <VideoStory wide={track("wide")} portrait={track("portrait")} />
}
```

**动画轨道编辑器**可拖动终点或通过滑块调整，点「保存版本」写入当前浏览器的本机存储。它不会上传到远端，也不会同步账号。隐私模式、清理站点数据或更换文件位置都可能影响读取。换设备或保存失败时请导出 JSON，再在目标浏览器导入。

## 在项目中检索设计规则

需要完整源码和 Node.js。ZIP 只提供手册检索，TGZ 提供组件与媒体，两者都不含技能安装器。以 Codex 为例，假设源码目录与已有的空项目目录 `my-app` 同级。在源码根目录生成令牌，预览写入清单，再执行安装。

```sh
node scripts/tokens.mjs
node adapters/install.mjs ../my-app codex
node adapters/install.mjs ../my-app codex --apply
```

安装器会写入项目的 `AGENTS.md`、`DESIGN.md` 和 `.agents/skills/designkit/`。已有项目请先检查同名文件。切换到目标项目根目录后，手动执行以下查询，查看保存操作的适用场景、例外和失败表现。

```sh
node .agents/skills/designkit/scripts/rules.mjs --find 保存
```

## 上线前走通一次真实操作

1. **键盘**。用 Tab 找到触发按钮，确认焦点清晰。打开对话框，按 Esc 关闭，检查焦点回到入口。给输入框保留可见标签和可读错误信息，关键指引直接写在页面上。
2. **触控与窄屏**。在手机、平板和桌面用相同的长文本复测。让按钮保留足够的触控面积，拖动操作提供按键或按钮路径。让宽表格在自身容器内滚动，并保留行标识。
3. **减动**。开启系统减少动态效果，重载 SVG 变形示例。动效舞台应等待「播放一次」。给持续运动的纹理传入 `paused`，用文字保留重要结果。其他组件和应用自定义动画需分别测试。
4. **数据**。用合成文件和测试账号验证失败、取消和重试。服务端复查文件、会话和权限。取消客户端请求后，先核实服务端结果再决定是否重试。

## 常见问题

| 现象 | 检查方法 |
| --- | --- |
| 双击后看不到演示 | 解压完整离线 ZIP，打开其中的 `index.html`。源码归档需先构建。用 `coverage.html` 或 `variants.tsv` 找回具体入口 |
| 离线浏览正常，安装却要联网 | TGZ 只打包 DesignKit。npm 还需解析依赖，包括 `animejs@5.1.0` 和 `three@0.188.0`。断网前准备依赖缓存，保留本地 TGZ 供锁文件引用 |
| 导入失败或没有类型 | 确认安装版本、文件名大小写和 `exports.tsv` 中的子路径。使用支持 ESM 的构建器，TypeScript 可选 `moduleResolution: "bundler"`。避免直接引用内部 dist 文件 |
| 手册里有样式，应用里没有 | 检查全局 CSS 导入、`dk` 容器和应用重置样式。检查构建产物是否保留令牌 |
| 切换变体后又跳回原值 | 受控模式在 `onVariant` 中更新 `variant`，仅设置初始值用 `defaultVariant`。预设名以 `variants.tsv` 为准 |
| 演示成功，服务端没有记录 | 上传和写入演示使用本地模拟。接入自己的请求函数、鉴权与存储，勿向演示输入真实凭据 |

## 从旧版本升级

保留原 TGZ、锁文件和旧预览。在独立分支按[安装步骤](../README.md)切换到 1.5.0，先验证已有的导入、主题和关键流程，再逐项引入新模块。

| 起点 | 需要复查的变化 |
| --- | --- |
| 1.1.0 | 保留根入口和审批流程。1.2.0 增加交互子路径，已有命令面板和新菜单共存时检查快捷键冲突 |
| 1.2.0 | 1.3.0 增加视觉与纹理模块。同名按钮可用导入别名区分 |
| 1.3.0 | 1.4.0 增加动效与参考效果，保留 215 条旧手册入口。复查依赖锁、动效重播、减动和现有深链 |
| 1.4.0 | 保留 17 个实践入口。升级后核对新增子路径和静态媒体部署，保留旧包与锁文件便于回退 |

## 从源码构建与贡献

构建手册需要对应版本的完整源码、Node.js 22.12+ 和 npm。组件与声明输出到 `dist/`，网站输出到 `site/`。只想浏览时直接使用离线 ZIP。自行构建的文件请单独计算校验值。

如需重新打包，请准备 Python 3.12，在全新源码目录中按顺序运行以下命令。先完成网站构建和测试，再生成两份可分发文件。

```sh
npm ci
npm run build
npm test
npm run build:offline
node scripts/pack.mjs
python scripts/zip.py
```

`node scripts/pack.mjs` 使用[安装包专用说明](../release-prep/package-readme.md)创建 `howeg-designkit-1.5.0.tgz`。`python scripts/zip.py` 将完整的 `offline-1.5.0/` 打包为 `DesignKit-1.5.0-offline.zip`，目标 ZIP 已存在时会停止。文件内容、换行、工具版本和压缩方式都可能影响校验值。

提交问题时附上版本、浏览器、屏幕宽度、最小复现、预期与实际结果。修改组件时同步用法和类型，令牌改在 `tokens/tokens.json`。复测桌面、平板、手机及键盘和减动路径，说明未验证项。示例和截图中只使用有权提交的素材与测试数据。

## 权利与第三方材料

[权利说明](../release-prep/RIGHTS.md)与[来源范围](../release-prep/SOURCES.md)分别列出项目授权和引用边界。DesignKit 自有源码未授予外部再分发许可。公开可见不构成开源授权。将自有源码或构建产物对外分发前，请取得相应授权。

第三方依赖及引用的实现遵循各自许可，见 [THIRD_PARTY.md](../THIRD_PARTY.md) 与离线包的 `NOTICES.txt` 和 `SOURCES.md`。保留适用的版权声明和许可文本。商标、插画、字体及第三方网站内容的权利归各自权利人。引入素材前逐项核实来源、版本、修改、使用范围与署名要求。

Mose 仓库代码的 MIT 许可（© 2026 Motion Kit contributors）仅覆盖相应代码，网站与第三方媒体另行核准。BoardUI 需逐项查看详情，未标 Pro 不能推定免费。hr-management 详情标为专业版，token-input 另有 Apache 2.0 归属。参考目录不授予素材使用权。日食分镜由项目程序绘制。
