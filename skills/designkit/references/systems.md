# 四套体系的迁移

先读项目 DESIGN.md，再以现有组件和用户任务判断。若两套都能完成任务，优先保留已接入的交互和术语。按产品、主要用户、技术栈、主体系、借用行为、验证路径依次写入决策记录。下表为 Web 转译示例。

原文行 · 主体系 | 适用 | 实现 | 例外 | 失败反例
---|---|---|---|---
L8 [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/layout)|个人内容工具，Apple 用户，SwiftUI 或 Web|起边放主信息，缩进和留白分组，按可用空间变栏，保安全区|动态字号变大时控件改竖排|分屏后功能消失
L14 [Material 3](https://m3.material.io/foundations/layout/layout-overview/overview)|跨屏列表，Android 或 Web|pane 放详情，rail 收导航，窄屏切单视图，明暗各配成对的容器与前景，按下和选中分开|铰链和系统栏留空|折叠后丢选择或文字融入底色
L20 [Fluent 2](https://fluent2.microsoft.design/layout)|协作工具，键盘用户，React|4px 网格分组，工具栏固定高频命令，复核默认、悬停、按下、焦点、禁用|图标可用 2、6、10px 光学补偿，触控区至少 44px|每项等距难辨分组或仅悬停可用
L26 [Carbon](https://carbondesignsystem.com/building-blocks/foundations/2x-grid)|运营分析，专业用户，语义表格|8px 小单元配倍分列，行标识和单位固定，过滤与批量操作同区，异常直标|项目有既定栅格时沿用，窄表保留可聚焦局部滚动|用独立卡片破坏跨行比较

例如订单核对由分析人员在桌面连续比较金额，即使技术栈是 React 也优先选 Carbon 的列与批量语义。已有 Fluent 组件时保留其行为，表格借鉴 Carbon。若同一数据主要供手机用户查单笔状态，改用 Material 的列表详情，后退验证锚点。
