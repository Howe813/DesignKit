import { DispatchInbox } from "./dispatch.js";
export { DispatchInbox };
import { WorkspaceRail } from "./workspace.js";
export { WorkspaceRail };
import { RangeBand } from "./rangeband.js";
export { RangeBand };
import { MentionField } from "./mention.js";
export { MentionField };
import { FileActions } from "./filemenu.js";
export { FileActions };
import { PreferencesPanel } from "./prefs.js";
export { PreferencesPanel };
import { LocalAccess } from "./authflow.js";
export { LocalAccess };
import { LocalChat } from "./localchat.js";
export { LocalChat };
import { LoadTrack } from "./loadtrack.js";
export { LoadTrack };
import { YearCompare } from "./yearcompare.js";
export { YearCompare };
import { TypeProof } from "./typeproof.js";
export { TypeProof };
import { BatchRows } from "./batchrows.js";
export { BatchRows };
import { ScheduleFields } from "./clockfield.js";
export { ScheduleFields };
import { ControlSet } from "./controlset.js";
export { ControlSet };
import { UsageMeter } from "./quota.js";
export { UsageMeter };
export const referenceEffects = [
  {
    id: "refx-quota",
    title: "配额与状态刻度",
    category: "数据展示",
    motion: "标签页方向键切换、悬停读数和分段预警",
    Component: UsageMeter,
    sourceFile: "quota.tsx",
  },
  {
    id: "refx-dispatch",
    title: "分组通知中心",
    category: "操作与反馈",
    motion: "按未读和提及过滤、逐条处理与撤销",
    Component: DispatchInbox,
    sourceFile: "dispatch.tsx",
  },
  {
    id: "refx-workspace",
    title: "工作区侧栏",
    category: "导航与布局",
    motion: "切换空间、折叠导航并检索树状目录",
    Component: WorkspaceRail,
    sourceFile: "workspace.tsx",
  },
  {
    id: "refx-rangeband",
    title: "预算区间",
    category: "输入与验证",
    motion: "双端约束、精确步进与单点筛选",
    Component: RangeBand,
    sourceFile: "rangeband.tsx",
  },
  {
    id: "refx-mention",
    title: "成员与命令输入",
    category: "输入与验证",
    motion: "筛选多选、键盘插入、整项删除与撤销",
    Component: MentionField,
    sourceFile: "mention.tsx",
  },
  {
    id: "refx-filemenu",
    title: "文件快捷菜单",
    category: "操作与反馈",
    motion: "右键、长按、Shift+F10 和触控菜单",
    Component: FileActions,
    sourceFile: "filemenu.tsx",
  },
  {
    id: "refx-prefs",
    title: "设置抽屉与对话框",
    category: "导航与布局",
    motion: "四向滑入、分区暂存和取消恢复",
    Component: PreferencesPanel,
    sourceFile: "prefs.tsx",
  },
  {
    id: "refx-authflow",
    title: "登录与验证流程",
    category: "输入与验证",
    motion: "切换注册、模拟第三方授权及验证码重发",
    Component: LocalAccess,
    sourceFile: "authflow.tsx",
  },
  {
    id: "refx-localchat",
    title: "离线对话历史",
    category: "人工智能",
    motion: "分段输出、停止续写和历史切换",
    Component: LocalChat,
    sourceFile: "localchat.tsx",
  },
  {
    id: "refx-loadtrack",
    title: "文件处理进度",
    category: "操作与反馈",
    motion: "文件校验、骨架等待、环形进度与取消",
    Component: LoadTrack,
    sourceFile: "loadtrack.tsx",
  },
  {
    id: "refx-yearcompare",
    title: "年度指标对比",
    category: "数据展示",
    motion: "切换订单双柱与营收面积、逐月探查",
    Component: YearCompare,
    sourceFile: "yearcompare.tsx",
  },
  {
    id: "refx-typeproof",
    title: "主题与排版校样",
    category: "数据展示",
    motion: "字号、字重与主题色透明度联动",
    Component: TypeProof,
    sourceFile: "typeproof.tsx",
  },
  {
    id: "refx-batchrows",
    title: "区间与批量选择",
    category: "数据展示",
    motion: "跨页范围选择、部分选中和选中金额",
    Component: BatchRows,
    sourceFile: "batchrows.tsx",
  },
  {
    id: "refx-clockfield",
    title: "日期与时间分段输入",
    category: "输入与验证",
    motion: "12 与 24 小时互转、起止校验和快捷调整",
    Component: ScheduleFields,
    sourceFile: "clockfield.tsx",
  },
  {
    id: "refx-controlset",
    title: "操作组与分隔样式",
    category: "操作与反馈",
    motion: "切换按钮样式、分隔线、折叠与行内操作",
    Component: ControlSet,
    sourceFile: "controlset.tsx",
  },
] as const;
