# 从任务找证据

## 定题

写清当前产品、品牌证据、谁在什么环境完成哪一步、成功信号、不能破坏的旧行为，再定要比较的问题。工作台筛选主要看条件能否持续可见、改错成本和返回位置。首单结算看金额、后果、纠错和确认。内容站看真实素材、裁切与阅读节奏。不要因案例流行就改变任务。

## 检索

从项目根目录运行。K 为本次真正加载的技能目录。库默认在工作目录的 research/visual-library/manifest.json。跨项目可给 --manifest 绝对路径或设置当前进程 DESIGNKIT_MANIFEST。路径优先级为显式参数、环境变量、当前项目、技能所在仓库。打包安装不会复制第三方素材。

~~~powershell
$K = '.agents/skills/designkit'
$M = (Resolve-Path '../DesignKit/research/visual-library/manifest.json').Path
node "$K/scripts/find.mjs" --manifest "$M" 结果 搜索 command 空状态
node "$K/scripts/find.mjs" --manifest "$M" --id 实际返回的ID --save item.json
~~~

原仓库用 skills/designkit，Claude Code 用 .claude/skills/designkit。多词按任一命中、命中数量和场景匹配排序。先查场景，再换中英文组件名、动作、状态。逐项用 --id 查 images、motion、interaction、kind、limit、license 和来源缺口。退出 1 表示库为空、不可读或结构错误，2 表示无命中。即使返回 0 也只表示匹配，文件存在不能证明图片正确或样例可操作。

## 打开、回放、操作

1. 用看图工具实际打开 screenshot.file 及相关 images[].asset.file，确认页面内容、状态、文字和分组。缩略图只用于挑选。检查是否是登录墙、占位或文档页。查看同类备选及自己的旧页面，固定相同目标比较。
2. 有相关 motion 时，打开首帧、中间帧和末帧，在库播放器回放或按下例用独立 Ego 标签播放。先正常速度，再慢放，记录触发、方向、焦点、静止反馈和时间点。帧序列只能证明采样变化，缺帧或重复静帧不能证明流畅。无序列但有可操作样例时亲自触发并录制回看。无相关动效写明不适用原因。
3. 检查 interaction 目标再用自有标签打开。相对地址基于清单目录，依赖模块的样例用该库已启动的可信本地服务，保留 query 和 hash。远端地址核域名及操作权限。用样例数据完成触发、选择、取消、键盘返回、异常恢复和重试中适用的路径。保留起点与结果截图。禁止运行未审查脚本、发送真实表单或改动用户数据。
4. 每项按「仅索引 / 原图已看 / 已回放 / 已操作」分别记证据。自制示例不代表官方行为，存档不代表线上现状。某项缺失时标明原因，继续查第二候选、旧页面或本地草稿。清单缺失时先用本地基线与草稿推进，标记参考库待核，不编造 ID、动效或结论。

如已启动素材库本地服务，使用其地址加 #候选ID，核对标题与来源再点「截图」「打开原图」「回放」「原速」「慢放 ¼」「试用」。确认动作发生，不能把 iframe 加载成功当作操作完成。

也可用上一步 --save 写入的单项 JSON。运行 ego-browser skill 后，在自己的任务空间脚本里使用下列片段，替换绝对路径。只传自己刚生成的 JSON。每个标签只用于本次回放，结束后按 Ego 说明释放。

~~~js
const {readFile} = await import('node:fs/promises')
const {replay} = await import('./.agents/skills/designkit/scripts/replay.mjs')
const item = JSON.parse((await readFile('./item.json','utf8')).replace(/^\uFEFF/,''))
const page = task.page('p1')
console.log(await replay(page,item,0,1))
console.log(await replay(page,item,0,0.25))
~~~

## 从观察到初稿

按 assets/decision.md 比较同一任务下的相关方案，写出具体细节、影响、借用与放弃理由。只有一案时拿项目原状或本地草稿作对照。用自己的品牌、文案和令牌重做。禁止照搬第三方素材、宣传数字和装饰。不要把参考界面当成交付验收图。

首稿使用项目里真实的对象名、动作名和限制。错误指出下一步，取消保留草稿，成功给可查结果。单独演示时声明样例。先看低装饰状态能否完成任务，再试要保留的视觉特征。按 references/review.md 逐端实渲，操作并留证，比较首稿和修订稿。若借来的细节损害理解、对比或操作，就移除再复测。
