import { referenceEffects as boardRows } from './board.js'
export { DispatchInbox, WorkspaceRail, RangeBand, MentionField, FileActions, PreferencesPanel, LocalAccess, LocalChat, LoadTrack, YearCompare, TypeProof, BatchRows, ScheduleFields, ControlSet, UsageMeter } from './board.js'
import { moseEffects } from './mose.js'
export * from './mose.js'
import { referenceEffects as editorRows } from './editor.js'
import { referenceEffects as visualRows } from './visual.js'
import { videoStoryEffect } from './video.js'
export { MotionWorkbench } from './editor.js'
export { ActivityMonth, DeckExport, FlowDiagram, ContrastLab } from './visual.js'
export * from './video.js'
import type { ComponentType } from "react";
import { SpringLetters } from "./spring.js";
export { SpringLetters };
import { AccessFinder } from "./access.js";
export { AccessFinder };
import { ActivityWeek } from "./activity.js";
export { ActivityWeek };
import { TrendProbe } from "./trend.js";
export { TrendProbe };
import { EditableLedger } from "./grid.js";
export { EditableLedger };
import { ThemeIris } from "./theme.js";
export { ThemeIris };
import { LightRays } from "./rays.js";
export { LightRays };
import { PointerFlame } from "./flame.js";
export { PointerFlame };
import { ComposerPulse } from "./composer.js";
export { ComposerPulse };
import { SlotPicker } from "./slots.js";
export { SlotPicker };
import { ScrollMeter } from "./meter.js";
export { ScrollMeter };
import { FlipCounter } from "./flap.js";
export { FlipCounter };
import { SceneScrubber } from "./story.js";
export { SceneScrubber };
import { SignalRoute } from "./signal.js";
export { SignalRoute };
import { ReviewChecklist } from "./audit.js";
export { ReviewChecklist };
import { PatternCompare } from "./compare.js";
export { PatternCompare };
import { SlideStage } from "./stage.js";
export { SlideStage };
export const referenceEffects = [
 ...boardRows,...moseEffects,...editorRows,...visualRows,videoStoryEffect,
  {
    id: "refx-spring",
    title: "弹性字块与揭幕",
    category: "操作与反馈",
    motion: "拖动回弹",
    Component: SpringLetters,
    sourceFile: "spring.tsx",
  },
  {
    id: "refx-access",
    title: "分类与权限检索",
    category: "导航与布局",
    motion: "搜索定位",
    Component: AccessFinder,
    sourceFile: "access.tsx",
  },
  {
    id: "refx-activity",
    title: "活动周历",
    category: "数据展示",
    motion: "环形进度",
    Component: ActivityWeek,
    sourceFile: "activity.tsx",
  },
  {
    id: "refx-trend",
    title: "趋势探针",
    category: "数据展示",
    motion: "曲线探查",
    Component: TrendProbe,
    sourceFile: "trend.tsx",
  },
  {
    id: "refx-grid",
    title: "行列编辑",
    category: "数据展示",
    motion: "拖动与重排",
    Component: EditableLedger,
    sourceFile: "grid.tsx",
  },
  {
    id: "refx-theme",
    title: "局部主题揭开",
    category: "操作与反馈",
    motion: "圆形揭幕",
    Component: ThemeIris,
    sourceFile: "theme.tsx",
  },
  {
    id: "refx-rays",
    title: "穿云光束",
    category: "动效与区块",
    motion: "光照漂移",
    Component: LightRays,
    sourceFile: "rays.tsx",
  },
  {
    id: "refx-flame",
    title: "指尖火焰",
    category: "动效与区块",
    motion: "粒子跟随",
    Component: PointerFlame,
    sourceFile: "flame.tsx",
  },
  {
    id: "refx-composer",
    title: "输入与思考反馈",
    category: "人工智能",
    motion: "描边流光",
    Component: ComposerPulse,
    sourceFile: "composer.tsx",
  },
  {
    id: "refx-slots",
    title: "预约时段",
    category: "输入与验证",
    motion: "选择确认",
    Component: SlotPicker,
    sourceFile: "slots.tsx",
  },
  {
    id: "refx-meter",
    title: "滚动刻度与渐隐",
    category: "导航与布局",
    motion: "掩膜与跟随",
    Component: ScrollMeter,
    sourceFile: "meter.tsx",
  },
  {
    id: "refx-flap",
    title: "翻板与勾线",
    category: "操作与反馈",
    motion: "翻转与描线",
    Component: FlipCounter,
    sourceFile: "flap.tsx",
  },
  {
    id: "refx-story",
    title: "分镜漫游",
    category: "动效与区块",
    motion: "滚动擦洗",
    Component: SceneScrubber,
    sourceFile: "story.tsx",
  },
  {
    id: "refx-signal",
    title: "节点传输",
    category: "数据展示",
    motion: "路径与脉冲",
    Component: SignalRoute,
    sourceFile: "signal.tsx",
  },
  {
    id: "refx-audit",
    title: "分组核验",
    category: "输入与验证",
    motion: "展开与波纹",
    Component: ReviewChecklist,
    sourceFile: "audit.tsx",
  },
  {
    id: "refx-compare",
    title: "组件别名对照",
    category: "导航与布局",
    motion: "筛选与分页",
    Component: PatternCompare,
    sourceFile: "compare.tsx",
  },
  {
    id: "refx-stage",
    title: "等比舞台",
    category: "动效与区块",
    motion: "视差与转场",
    Component: SlideStage,
    sourceFile: "stage.tsx",
  },
] as const satisfies readonly {
  id: string;
  title: string;
  category: string;
  motion: string;
  Component: ComponentType;
  sourceFile: string;
}[];
