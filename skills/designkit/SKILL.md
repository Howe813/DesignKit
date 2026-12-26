---
name: designkit
description: Design, implement or revise frontend pages and components, choose a design system, and verify responsive UI with rendered screenshots. 用于新建、修改前端界面、布局、组件交互及视觉验收。
---

# DesignKit

1. 每次写或改页面前，先读目标项目 DESIGN.md、就近指令、依赖、令牌、现有组件和文案。明确产品、受众、首要动作、成功信号、已有品牌与不应改变的路径。缺规范时在授权开发范围内按 [设计记录](assets/decision.md) 建立项目规范。仅审查时保持只读，已有界面先渲染留基线。
2. 每次执行 [看图、回放、操作与取舍](references/observe.md)，用 [检索脚本](scripts/find.mjs) 查询 research/visual-library/manifest.json。打开原图、回放相关动效、实际操作可用样例，按设计记录写明采用与舍弃理由。禁止由索引或记忆直接定稿。缺失时明确降级，不能把候选当实测。
3. 读 [产品规则](references/product.md)、[设计细节](references/craft.md) 和 [选型](references/systems.md)。按 [布局](references/layout.md) 定阅读顺序和三端变化。组件或行为变化按 [交互表](references/interaction.md) 查对应章节。选用外部模式前看 [来源应用](references/patterns.md)。仅在悬浮导航需要时用 [渐进模糊](references/blur.md)。
4. 先实渲低装饰初稿，用真实产品术语、典型数据和最长值走通一个操作，按相同内容比较备选方案。先修阅读顺序、密度和反馈，再决定是否需要装饰。复用项目令牌、原生语义及组件，覆盖正常、悬停、按下、加载、空、失败、恢复、禁用、焦点及成功。演示用明确标记的本地样例，保留用户数据，不触发真实交易或外发。实现请求范围内的改动。
5. 用 [实时验收工具](scripts/live/README.md) 执行 [三端复测](references/review.md)，使用 [验收单](assets/review.md) 记录证据。发现错位、留白、层级、溢出、交互缺陷就修源，再实渲截图复验。只读审查列复现步骤。区分实测、推断、未验证，说明剩余风险。
