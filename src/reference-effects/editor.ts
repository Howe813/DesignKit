import { MotionWorkbench } from "./workbench.js";
export { MotionWorkbench };
export const referenceEffects = [
  {
    id: "refx-workbench",
    title: "动画轨道编辑器",
    category: "动效与区块",
    motion: "拖动终点、编辑关键帧与本机版本",
    Component: MotionWorkbench,
    sourceFile: "workbench.tsx",
  },
] as const;
