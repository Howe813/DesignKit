# 顶部悬浮导航的渐进式背景模糊

只在内容滚到导航背后且需要保留上下文时启用。主库 React 直接用 Navigation，传 label 与交互子节点，加载主库样式。以下为独立实现步骤。

1. nav 设 sticky、top 0、独立层叠上下文，默认背景 var(--dk-bg)。其内放绝对定位的背景层，向下延伸一个小间距，aria-hidden、pointer-events:none，层级在链接后面。文字始终在独立前景，不给 nav 本体加 filter。
2. 同时支持 backdrop-filter 与 mask-image 时依次生成六个覆盖层。第 i 层从 0 计，半径取 [0,2,4,8,16,24]px。令 s=(i−1)×16%，遮罩 linear-gradient(to top, transparent s, currentColor s+16%, currentColor s+32%, transparent s+48%)，实际写 CSS 时换算成百分数或 calc。遮罩交叠使从内容边缘的 0px 到顶部 24px 视觉渐变。多层合成不代表物理半径线性插值。
3. 用带底色的半透明表面托字。弱设备卡顿、减少透明度、强制颜色、滤镜不支持或对比不足时隐藏全部背景层，恢复实底。滚动容器按实测导航高度留 scroll-padding-block-start。
4. 用高反差条纹和文字滚过上下边，截取顶部、中段和切换实底状态。检查每层计算值、遮罩、交界硬线、焦点和点击。背景完全不透、文字跟着模糊、滚动跨过分界突变均失败。
