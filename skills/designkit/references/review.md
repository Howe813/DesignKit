# 页面验证

优先使用[实时验收命令](../scripts/live/README.md)。从 Skill 根运行 node scripts/live/live.mjs --url http://127.0.0.1:5173/ --ready main --expect 目标页的唯一文字 --out ./review。替换为授权的实际页面和就绪文字。依赖、打包方式及异常处理见说明。每轮用新任务空间，禁止以历史 JSON 判通过。下面保留的 capture.mjs 是已在 Ego 任务中时的低层截图入口。

1. 按仓库说明启动本地预览，用独立标签和脱敏样例打开目标路由。检查标题和主体数据，登录页、空壳或构建日志不算成功。记录数据和交互路径。已有修改先保留，禁止真实提交和覆盖证据。
2. 在支持的浏览器工具实渲 1440×900、768×1024、390×844，另查 320px、项目断点两侧、200% 缩放、长译文、RTL、浅深和减动。比较同一视口同一状态的前后截图。无自动化时用响应式视图逐张保存。截图包含私密信息时只在授权本地目录留存。
3. Ego 可用时先运行 ego-browser skill，按其说明将下例置于独立脚本，使用真实绝对路径替换示例、以已观察到的内容替换就绪条件。使用自己的标签。另轮按 Ego 说明结束。脚本仅模拟 CSS 视口，真机触摸、软键盘和读屏另测。灰度样式可能改变固定定位，仅用来判断层次。CSP 阻止样式时用浏览器灰度模拟，不降低安全设置。

~~~js
const task = await createTaskSpace('review invoices')
const page = task.page('p1')
await page.goto('http://127.0.0.1:4186/?page=ledger')
const {capture} = await import('./.agents/skills/designkit/scripts/capture.mjs')
console.log(await capture(page,'./review-before',()=>document.querySelector('h1')?.textContent.includes('交易记录')))
~~~

4. 实际打开所有截图。先看灰度主次，再看原图列边、字形基线、末行、间距、遮挡、首屏操作与滚动末端。检查 scrollWidth 与 clientWidth，定位越界节点，必要时给文字列 min-width:0、网格 minmax(0,1fr)、表格独立可聚焦滚区。禁止全局裁切掩盖缺陷。
5. 用开发者工具或 axe 测实际色对，记录前景、背景、状态与比值。透明层及图片需用合成后最差背景重测。文字 4.5:1，必要非文本边界 3:1。操作最小触控 44×44 CSS px 是产品要求。[WCAG 2.2](https://www.w3.org/TR/WCAG22/) 2.5.8 AA 为 24×24 且有例外。
6. 用键盘、触控和读屏走主流程，测焦点环、Esc、焦点归还、公告、拖动替代。切换慢网、失败、空、重试、双击、返回与刷新。动效慢放和中途反向，减动保留静态结果。
7. 阻断任务、误导、数据风险、键盘不可达和不达标对比先修，再改分组和细节。同因先改共用组件或令牌。每轮用新目录重跑原脚本及失败步骤，再查关联页面。无可执行环境时记录缺失条件与未验项，禁止标通过。
