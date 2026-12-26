# 项目安装

从 DesignKit 根目录运行。建议使用 Node 22.12+。目标为已存在的专用项目目录。省略 --apply 只预览。只需一个工具时把 all 换为对应名称。

~~~sh
node adapters/install.mjs "../my-project" all
node adapters/install.mjs "../my-project" all --apply
node adapters/test.mjs
node adapters/test-library.mjs
~~~

技能安装不携带研究素材。按 [离线检索与验收](../release-prep/README.md) 生成自制示例后，运行 node adapters/test-library.mjs site/library/manifest.json Dialog。

2026-12-26 在 Ego 查阅以下官方页面并比对项目路径。表中的实际入口位于目标项目根目录。安装只写本地项目，不修改用户配置、信任状态、权限、全局目录或云端。

| 参数和官方文档 | SKILL.md 所在目录 | 检查方式 |
|---|---|---|
| [codex](https://developers.openai.com/codex/skills/) | .agents/skills/designkit | 从项目启动，检查技能选择器与 $designkit。保留隐式调用 |
| [claude](https://code.claude.com/docs/en/skills) | .claude/skills/designkit | /skills 查来源，/designkit 显式调用。个人同名技能可能优先 |
| [muse](https://meta-models.github.io/muse-code-sdk/1.4/guides/extend/skills/) | .agents/skills/designkit | 按 Meta Muse Code 1.4 解释。可信工作区运行 muse skills list 检查 project 与 activation，或 /designkit。也扫描 .claude，遇同名核实生效路径。其他 Muse 产品未确认 |
| [antigravity](https://antigravity.google/docs/skills/) | .agents/skills/designkit | 新会话检查 / 菜单。旧 .agent/skills 兼容，避免重复安装。远程项目不会读取仅本地的目录 |

all 为三个共用 .agents 的客户端安装一份，Claude Code 单设一份。每份都包括同源令牌快照。主库更新后先在空目录导出新版并 diff。既有同名不同内容的技能文件触发整批预检失败，既有 DESIGN.md、AGENTS.md、CLAUDE.md 保留，出现 PRESERVE 时比较并按项目权限合并前端指令。未声明支持这些指令文件的工具仅依赖技能发现。项目技能按描述匹配，触发受版本、信任与设置影响，无法承诺每次自动调用。

安装前确认目标绝对路径，不在安装中并发改目录。预检拒绝技能目录内链接和目标父目录链接。独占新建，不删除任何文件。若中途设备错误，检查 CREATE 输出并重新预览。卸载仅移除与本次新增清单一致且未被编辑的文件。模拟测试不启动模型，不等同客户端实际调用。
