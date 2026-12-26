# 私有源码交付

适用 Howe813/DesignKit。研究工作区只运行第一步。需要 Node 22.12+、npm、Chrome 稳定版，压缩使用 Python 3.10+。在 PowerShell 逐行执行，任何非零退出都停止。所有输出仅供本机审查。

## 生成干净副本

~~~powershell
$stage = node release-prep/stage.mjs
if ($LASTEXITCODE) { throw 'stage failed' }
Set-Location -LiteralPath $stage
~~~

已有干净检出可直接从下一节开始。每次重新收录先检查 stage.mjs 的逐文件名单及变换，逐行审核改动和权利证明。工具拒绝链接、嵌套仓库、异常锁文件、常见密钥和本机路径，检查相对 Markdown 文件链接。只写临时新目录。重新生成忽略规则、引用入口、干净索引、令牌镜像与 inventory.json，移除历史档案命令，修正示例路径和测试输出父目录，在构建后装配参考库。以当前源码为准，未列入的新增功能需人工汇合。清单按 UTF-8 无 BOM 与 LF 计算 SHA-256。

## 安装和浏览

~~~powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run build
node skills/designkit/scripts/find.mjs 搜索
npm run preview
~~~

本地手册 http://127.0.0.1:4186/ 和参考库 http://127.0.0.1:4186/library/ 共用一个预览服务。搜索 Dialog，选创建项目，点「DesignKit 中文手册」到实际演示页。来源与缺口可按来源筛选。构建时不读取私人素材，初始仅归档条目可在沙盒试用，其他条目可点来源链接。素材生成后可切换三种尺寸，项目弹窗和归档通知可回放。不要通过文件协议双击入口。停止预览后再重建。安装需可访问锁定镜像或已有完整 npm 缓存。

## 生成自己的离线素材并验收

~~~powershell
npm ci --prefix release-prep --ignore-scripts --no-audit --no-fund
node adapters/test.mjs
node adapters/test-library.mjs research/visual-library/manifest.json Dialog
npm test
npm run build
node release-prep/verify.mjs
node skills/designkit/scripts/find.mjs --manifest site/library/manifest.json --id dk-projects
npm run preview
~~~

生成器使用本机 Chrome 空白上下文和回环服务。可设置 DK_BROWSER 为 msedge 后实测兼容性。依赖就绪后采样无需登录、私库或外网。截图写入 site/library，检查明细在 evidence 下的独立目录。重新构建会清空生成素材。任一次中断后先重建再验证。交易记录、创建项目等手册条目有三端首屏。创建项目的弹窗和归档通知各按 CSS 时间轴采七帧，可检索、原速或慢放，不能用于证明实际帧率。检索输出含本机真实路径，仅限本地。消费测试会联网解析 React 等版本范围，离线生成图片时可以单独运行构建和验证命令。Ego 全量验收另跑 npm run verify:handbook，它也会重建。

## 1.1.0 模板与实际操作

干净副本在 docs/workflows.tsx 导出 Workflow，kind 可选 ledger、projects、ai、archive。模板与手册使用相同组件和模拟记录。接入示例见手册的「接入指南」。模板面向浏览器，依赖 React、Lucide、源码组件、release-prep/Archive.tsx 和两份样式入口。模板不随 npm 组件压缩包发布。迁移到其他产品前隔离本地存储键、URL 查询参数与示例样式，替换数据和权限边界。交易筛选和项目草稿只用于模拟数据，审批不执行真实动作。归档状态随页面卸载清除。

全量复测请在构建后运行 node skills/designkit/scripts/live/live.mjs --handbook site。默认 11 页、浅深色、三端共 66 个样本，另有 40 项既有操作及每端两项归档练习。检查终端打印的本轮证据目录。执行 node scripts/review-contrast.mjs 跟本轮 report.json 的位置，复核自动判定不出的对比度。该工具按记录的前景与最靠近的背景层计算，不能证明页面所有状态可访问。

原始研究工作区运行 stage.mjs 时会拆出三个既有工作流并加入归档模板。干净副本再次封存直接保留 docs/workflows.tsx，不覆盖后续修改。每次改变路由或手册结构都要核对 integrate.mjs 和录制测试的匹配位置。技能本身不包含第三方演示包。Vite 开发服务器不提供私有库，构建后通过预览服务访问内置参考库。

## 封存

~~~powershell
python release-prep/archive.py
~~~

仅在刚生成并复核的可信副本执行。校验清单内文件并只压入这些文件与清单自身，固定条目顺序与时间，回读逐字节核对后输出临时路径和包摘要。校验和不证明作者身份。对照源工作区重新生成的清单和 ZIP，复核差异及 [权利说明](RIGHTS.md)。同版本 Python 和 zlib 下比较包摘要。禁止向远端上传临时工作目录、站点产物或证据目录。仅使用复核后的源码清单。按 [回流和迁移流程](CONTRIBUTING.md) 完成交付评审。本工具不创建仓库、不推送、不发布 npm。

