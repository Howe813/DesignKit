import { ActivityMonth } from "./month.js";
export { ActivityMonth };
import { DeckExport } from "./deck.js";
export { DeckExport };
import { FlowDiagram } from "./mapflow.js";
export { FlowDiagram };
import { ContrastLab } from "./contrast.js";
export { ContrastLab };
export const referenceEffects = [
  {
    id: "refx-month",
    title: "活动月历与日程",
    category: "数据展示",
    motion: "按月翻页、三环读数与日程增删",
    Component: ActivityMonth,
    sourceFile: "month.tsx",
  },
  {
    id: "refx-deck",
    title: "离线演示稿",
    category: "操作与反馈",
    motion: "编辑分镜并导出 HTML",
    Component: DeckExport,
    sourceFile: "deck.tsx",
  },
  {
    id: "refx-mapflow",
    title: "可编辑流程图",
    category: "数据展示",
    motion: "解析分支与回路、定位相邻节点并导出 SVG",
    Component: FlowDiagram,
    sourceFile: "mapflow.tsx",
  },
  {
    id: "refx-contrast",
    title: "文字对比度检查",
    category: "操作与反馈",
    motion: "检测正文和大字、修复对比度并交换色值",
    Component: ContrastLab,
    sourceFile: "contrast.tsx",
  },
] as const;
