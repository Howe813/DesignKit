# DesignKit 实时审查

准备 Node 22.12+ 和能运行 ego-browser skill 的 Ego 浏览器。工具只需 axe-core 4.14.1。推荐将 howeg-designkit-review-1.1.0.tgz 安装到独立工具目录，或复制整个 live 目录并在那里运行 npm install --ignore-scripts。不要把 node_modules 放到要分发的 Skill 内。Windows 若阻止 npm.ps1，改用 npm.cmd。原仓库 npm ci 后可直接运行 npm run verify。

~~~powershell
npm install --prefix ./review-tools --ignore-scripts ./howeg-designkit-review-1.1.0.tgz
node ./review-tools/node_modules/@howeg/designkit-review/live.mjs --url http://127.0.0.1:4297/ --ready main --expect 结算资料 --viewports 1440x900,768x1024,390x844 --out "./审查/修改前" --session 结算
~~~

## 改动前

1. 读目标项目 DESIGN.md、AGENTS.md 或 CLAUDE.md、实际使用的 SKILL.md、样式入口和令牌源。确认用户、设备、可完成的任务、首要结果与不得改变的状态。没有设计规范时，先在授权范围内按 Skill 的 assets/decision.md 建立。
2. 先启动目标项目，选择脱敏演示数据和能识别真实内容的文字。URL 需使用最终地址，不接受带口令的 URL。用 --ready 指定 CSS 选择器，默认 body。--expect 必填，须为该元素可见正文的子串。空壳、重定向、文字不符或浏览器失败都不能通过。不要传递敏感 URL、密钥或个人资料。
3. 运行上面的命令。--out 相对调用时目录，默认 evidence/live。--viewports 默认桌面 1440x900、平板 768x1024、手机 390x844，可用英文逗号添加 320x800 或断点两侧尺寸。--session 是前缀，每次附加 UUID，新建独立 Ego 任务空间，结束时关闭自己的标签。任务空间不等于独立浏览器配置。通用模式不填表、不点击、不清存储，不干预登录，页面本身仍可能执行自身请求或写入。只使用获准打开的测试页面。

## 审查与修复

每轮新建带时间和 UUID 的目录，实测页面及 PNG 尺寸和当前运行 ID，绝不读取历史验收报告判通过。report.json 包含视口、溢出、坏图、触控小目标、axe 违规及 incomplete。只检八条规则，详见 capture.mjs。异常、视口不符、整页横溢、已知坏图、常见可见控件不足 44px、规则违规和交互失败返回非零。密集正文链接等有例外时由项目负责人复核。退出码零只说明自动检查未发现明确失败，incomplete 仍需补测。截图为首屏，模拟触摸、减动和色觉灰度，无真实设备或读屏认证。

逐张打开同尺寸彩色及灰度图，核主次、基线、边距、长字换行、局部滚动、空错误状态。透明底、叠层、图标应按实际最差背景复核正文 4.5:1 及非文本边界 3:1。发现问题回到源文件修布局约束、令牌或交互，禁止靠裁切或删检查掩盖。重新构建，保持 URL、视口、数据、预期文字一致再次实测，将两次目录、根因、补丁、人工结论和未验证项写入项目验收单。工具不自动改业务源码。

## 仅限 DesignKit 手册

~~~powershell
npm run verify:handbook
~~~

在 DesignKit 仓库根执行，先构建，再运行 live.mjs --handbook site。仅接受可信本地手册构建目录，与 --url 互斥。临时服务只监听 127.0.0.1 随机端口，白名单提供入口及其 JS/CSS，将该页 localStorage 映射到内存并禁止表单与网络外发。每次导航核验本轮标记。按指定宽高检查十一页浅深两主题，每个宽度另测归档、撤销与通知关闭后的恢复，随后固定 1280×800 和 390×844 做 40 项操作。自定义 URL 永不进入此分支。不得用来执行外部下载的站点或未知构建。

## 快速复现消费项目

在根目录运行 npm test，脚本打包并在独立临时项目内安装、类型检查、静态渲染和构建。若要测试业务项目，用上文的通用模式指定实际预览地址与预期内容。