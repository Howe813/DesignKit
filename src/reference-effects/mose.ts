import { SharedCost } from "./shared-cost.js";
export { SharedCost };
import { TipReceipt } from "./tip-receipt.js";
export { TipReceipt };
import { SeatMatrix } from "./seat-matrix.js";
export { SeatMatrix };
import { SeatBilling } from "./seat-billing.js";
export { SeatBilling };
import { EffortDial } from "./effort-dial.js";
export { EffortDial };
import { VariantBasket } from "./variant-basket.js";
export { VariantBasket };
import { StageFunnel } from "./stage-funnel.js";
export { StageFunnel };
import { CandleWindow } from "./candle-window.js";
export { CandleWindow };
import { BillRail } from "./bill-rail.js";
export { BillRail };
import { FiveMinuteClock } from "./five-minute-clock.js";
export { FiveMinuteClock };
import { WeekStrip } from "./week-strip.js";
export { WeekStrip };
import { PulsePanel } from "./pulse-panel.js";
export { PulsePanel };
import { StorageSweep } from "./storage-sweep.js";
export { StorageSweep };
import { CaseQueue } from "./case-queue.js";
export { CaseQueue };
import { StyleComposer } from "./style-composer.js";
export { StyleComposer };
import { ConversationBeacons } from "./conversation-beacons.js";
export { ConversationBeacons };
import { LengthRibbon } from "./length-ribbon.js";
export { LengthRibbon };
import { ParcelSeals } from "./parcel-seals.js";
export { ParcelSeals };
import { PocketReel } from "./pocket-reel.js";
export { PocketReel };
import { NestedPill } from "./nested-pill.js";
export { NestedPill };
import { FolderFan } from "./folder-fan.js";
export { FolderFan };
import { RouteBoard } from "./route-board.js";
export { RouteBoard };
import { WeatherWardrobe } from "./weather-wardrobe.js";
export { WeatherWardrobe };
import { StubCheck } from "./stub-check.js";
export { StubCheck };
import { CurtainCompare } from "./curtain-compare.js";
export { CurtainCompare };
import { PaperReveal } from "./paper-reveal.js";
export { PaperReveal };
import { BookSpines } from "./book-spines.js";
export { BookSpines };
import { CrumpleSheet } from "./crumple-sheet.js";
export { CrumpleSheet };
import { SleevePull } from "./sleeve-pull.js";
export { SleevePull };
import { ArcActions } from "./arc-actions.js";
export { ArcActions };
import { CardDock } from "./card-dock.js";
export { CardDock };
import { TrashUndo } from "./trash-undo.js";
export { TrashUndo };
import { ReactionLedger } from "./reaction-ledger.js";
export { ReactionLedger };
import { PresenceCycle } from "./presence-cycle.js";
export { PresenceCycle };
import { MemberRestore } from "./member-restore.js";
export { MemberRestore };
import { LocalDispatch } from "./local-dispatch.js";
export { LocalDispatch };
import { SearchCascade } from "./search-cascade.js";
export { SearchCascade };
import { TypeBench } from "./type-bench.js";
export { TypeBench };
import { WordCycle } from "./word-cycle.js";
export { WordCycle };
import { ReleaseSteps } from "./release-steps.js";
export { ReleaseSteps };
import { LightMixer } from "./light-mixer.js";
export { LightMixer };
import { PivotGrid } from "./pivot-grid.js";
export { PivotGrid };
import { CropWindow } from "./crop-window.js";
export { CropWindow };
import { DockInbox } from "./dock-inbox.js";
export { DockInbox };
import { TaskSweep } from "./task-sweep.js";
export { TaskSweep };
import { FolioTabs } from "./folio-tabs.js";
export { FolioTabs };
import { DepthDeck } from "./depth-deck.js";
export { DepthDeck };
import { SplitOrder } from "./split-order.js";
export { SplitOrder };
import { FocusLens } from "./focus-lens.js";
export { FocusLens };
import { PointLatch } from "./point-latch.js";
export { PointLatch };
import { PetalField } from "./petal-field.js";
export { PetalField };
import { BlinkFollower } from "./blink-follower.js";
export { BlinkFollower };
import { ReflectDisc } from "./reflect-disc.js";
export { ReflectDisc };
import { FacetLight } from "./facet-light.js";
export { FacetLight };
import { MergeOrbs } from "./merge-orbs.js";
export { MergeOrbs };
import { PressVortex } from "./press-vortex.js";
export { PressVortex };
import { ReliefRoute } from "./relief-route.js";
export { ReliefRoute };
import { OrbitPicker } from "./orbit-picker.js";
export { OrbitPicker };
import { LayerMove } from "./layer-move.js";
export { LayerMove };
export const moseEffects = [
  {
    id: "refx-shared-cost",
    title: "账单均分",
    motion: "调整人数并分配余分",
    sourceFile: "shared-cost.tsx",
    rows: [22],
    category: "操作与反馈",
    Component: SharedCost,
  },
  {
    id: "refx-tip-receipt",
    title: "折叠消费小票",
    motion: "展开并重算服务费",
    sourceFile: "tip-receipt.tsx",
    rows: [33],
    category: "操作与反馈",
    Component: TipReceipt,
  },
  {
    id: "refx-seat-matrix",
    title: "小剧场选座",
    motion: "多选与退选",
    sourceFile: "seat-matrix.tsx",
    rows: [45],
    category: "操作与反馈",
    Component: SeatMatrix,
  },
  {
    id: "refx-seat-billing",
    title: "团队订阅",
    motion: "切换账期与席位",
    sourceFile: "seat-billing.tsx",
    rows: [82],
    category: "操作与反馈",
    Component: SeatBilling,
  },
  {
    id: "refx-effort-dial",
    title: "工期估算",
    motion: "调天数后重算",
    sourceFile: "effort-dial.tsx",
    rows: [90],
    category: "操作与反馈",
    Component: EffortDial,
  },
  {
    id: "refx-variant-basket",
    title: "分色购物袋",
    motion: "切换配色并撤回末件",
    sourceFile: "variant-basket.tsx",
    rows: [25],
    category: "操作与反馈",
    Component: VariantBasket,
  },
  {
    id: "refx-stage-funnel",
    title: "转化漏斗",
    motion: "点选查看阶段收口",
    sourceFile: "stage-funnel.tsx",
    rows: [16],
    category: "操作与反馈",
    Component: StageFunnel,
  },
  {
    id: "refx-candle-window",
    title: "蜡烛图探针",
    motion: "切换周期并检查开高低收",
    sourceFile: "candle-window.tsx",
    rows: [13],
    category: "操作与反馈",
    Component: CandleWindow,
  },
  {
    id: "refx-bill-rail",
    title: "账期横栏",
    motion: "跨日查应付款",
    sourceFile: "bill-rail.tsx",
    rows: [81],
    category: "操作与反馈",
    Component: BillRail,
  },
  {
    id: "refx-five-minute-clock",
    title: "五分钟时钟",
    motion: "按住连续调时",
    sourceFile: "five-minute-clock.tsx",
    rows: [94],
    category: "操作与反馈",
    Component: FiveMinuteClock,
  },
  {
    id: "refx-week-strip",
    title: "跨月周计划",
    motion: "翻周与逐日选取",
    sourceFile: "week-strip.tsx",
    rows: [95],
    category: "操作与反馈",
    Component: WeekStrip,
  },
  {
    id: "refx-pulse-panel",
    title: "心率面板",
    motion: "三级展开与调节",
    sourceFile: "pulse-panel.tsx",
    rows: [93],
    category: "操作与反馈",
    Component: PulsePanel,
  },
  {
    id: "refx-storage-sweep",
    title: "容量扫描",
    motion: "检查并还原模拟存储",
    sourceFile: "storage-sweep.tsx",
    rows: [75],
    category: "操作与反馈",
    Component: StorageSweep,
  },
  {
    id: "refx-case-queue",
    title: "工单处理栈",
    motion: "保留、归档与撤销",
    sourceFile: "case-queue.tsx",
    rows: [86],
    category: "操作与反馈",
    Component: CaseQueue,
  },
  {
    id: "refx-style-composer",
    title: "风格组合",
    motion: "限定三项后生成本地描述",
    sourceFile: "style-composer.tsx",
    rows: [91],
    category: "操作与反馈",
    Component: StyleComposer,
  },
  {
    id: "refx-conversation-beacons",
    title: "对话指示灯",
    motion: "切换说话方与静音",
    sourceFile: "conversation-beacons.tsx",
    rows: [1, 70],
    category: "操作与反馈",
    Component: ConversationBeacons,
  },
  {
    id: "refx-length-ribbon",
    title: "口令长度反馈",
    motion: "输入与退格改变长度条",
    sourceFile: "length-ribbon.tsx",
    rows: [3],
    category: "操作与反馈",
    Component: LengthRibbon,
  },
  {
    id: "refx-parcel-seals",
    title: "分段拆封",
    motion: "逐条揭封与弹出",
    sourceFile: "parcel-seals.tsx",
    rows: [6],
    category: "操作与反馈",
    Component: ParcelSeals,
  },
  {
    id: "refx-pocket-reel",
    title: "折叠放映机",
    motion: "播放、暂停、定位与收起",
    sourceFile: "pocket-reel.tsx",
    rows: [7, 11],
    category: "操作与反馈",
    Component: PocketReel,
  },
  {
    id: "refx-nested-pill",
    title: "胶囊菜单",
    motion: "深入、返回与退出",
    sourceFile: "nested-pill.tsx",
    rows: [9],
    category: "操作与反馈",
    Component: NestedPill,
  },
  {
    id: "refx-folder-fan",
    title: "照片收纳箱",
    motion: "展开、选图与合上",
    sourceFile: "folder-fan.tsx",
    rows: [10],
    category: "操作与反馈",
    Component: FolderFan,
  },
  {
    id: "refx-route-board",
    title: "路线与站点",
    motion: "切换路线、停靠点与折叠",
    sourceFile: "route-board.tsx",
    rows: [14, 19],
    category: "操作与反馈",
    Component: RouteBoard,
  },
  {
    id: "refx-weather-wardrobe",
    title: "气象穿搭",
    motion: "联动天气与衣着",
    sourceFile: "weather-wardrobe.tsx",
    rows: [21],
    category: "操作与反馈",
    Component: WeatherWardrobe,
  },
  {
    id: "refx-stub-check",
    title: "撕票核验",
    motion: "核验后自动恢复",
    sourceFile: "stub-check.tsx",
    rows: [24],
    category: "操作与反馈",
    Component: StubCheck,
  },
  {
    id: "refx-curtain-compare",
    title: "双色对照",
    motion: "拖动分界线与双击居中",
    sourceFile: "curtain-compare.tsx",
    rows: [27],
    category: "操作与反馈",
    Component: CurtainCompare,
  },
  {
    id: "refx-paper-reveal",
    title: "纸卡背面与票根",
    motion: "翻面、揭角与展开条码",
    sourceFile: "paper-reveal.tsx",
    rows: [28, 35, 52],
    category: "操作与反馈",
    Component: PaperReveal,
  },
  {
    id: "refx-book-spines",
    title: "书脊浏览",
    motion: "展开选中的书封",
    sourceFile: "book-spines.tsx",
    rows: [29],
    category: "操作与反馈",
    Component: BookSpines,
  },
  {
    id: "refx-crumple-sheet",
    title: "揉纸海报",
    motion: "收拢与还原",
    sourceFile: "crumple-sheet.tsx",
    rows: [38],
    category: "操作与反馈",
    Component: CrumpleSheet,
  },
  {
    id: "refx-sleeve-pull",
    title: "唱片抽取",
    motion: "抽出唱片与切换封套",
    sourceFile: "sleeve-pull.tsx",
    rows: [41],
    category: "操作与反馈",
    Component: SleevePull,
  },
  {
    id: "refx-arc-actions",
    title: "扇形选择器",
    motion: "扇形展开、选择与收起",
    sourceFile: "arc-actions.tsx",
    rows: [42, 89, 63],
    category: "操作与反馈",
    Component: ArcActions,
  },
  {
    id: "refx-card-dock",
    title: "读卡槽",
    motion: "插入与退出",
    sourceFile: "card-dock.tsx",
    rows: [43],
    category: "操作与反馈",
    Component: CardDock,
  },
  {
    id: "refx-trash-undo",
    title: "拖放回收",
    motion: "拖入回收区或点击移除",
    sourceFile: "trash-undo.tsx",
    rows: [48],
    category: "操作与反馈",
    Component: TrashUndo,
  },
  {
    id: "refx-reaction-ledger",
    title: "互动计数",
    motion: "累计、取消与打卡",
    sourceFile: "reaction-ledger.tsx",
    rows: [53, 57, 65],
    category: "操作与反馈",
    Component: ReactionLedger,
  },
  {
    id: "refx-presence-cycle",
    title: "在线状态",
    motion: "循环或直接选择",
    sourceFile: "presence-cycle.tsx",
    rows: [50, 60],
    category: "操作与反馈",
    Component: PresenceCycle,
  },
  {
    id: "refx-member-restore",
    title: "成员标签",
    motion: "移除与原位恢复",
    sourceFile: "member-restore.tsx",
    rows: [59],
    category: "操作与反馈",
    Component: MemberRestore,
  },
  {
    id: "refx-local-dispatch",
    title: "发送反馈",
    motion: "等待与完成回执",
    sourceFile: "local-dispatch.tsx",
    rows: [55, 79],
    category: "操作与反馈",
    Component: LocalDispatch,
  },
  {
    id: "refx-search-cascade",
    title: "搜索字落",
    motion: "回车后逐字下落",
    sourceFile: "search-cascade.tsx",
    rows: [61],
    category: "操作与反馈",
    Component: SearchCascade,
  },
  {
    id: "refx-type-bench",
    title: "字样实验台",
    motion: "调整字体、对齐、粗细和间距",
    sourceFile: "type-bench.tsx",
    rows: [64, 56],
    category: "操作与反馈",
    Component: TypeBench,
  },
  {
    id: "refx-word-cycle",
    title: "逐词显现",
    motion: "播放、停顿与循环",
    sourceFile: "word-cycle.tsx",
    rows: [66],
    category: "操作与反馈",
    Component: WordCycle,
  },
  {
    id: "refx-release-steps",
    title: "版本轨迹",
    motion: "前进或回看节点",
    sourceFile: "release-steps.tsx",
    rows: [67, 92],
    category: "操作与反馈",
    Component: ReleaseSteps,
  },
  {
    id: "refx-light-mixer",
    title: "桌面光源",
    motion: "色温与亮度",
    sourceFile: "light-mixer.tsx",
    rows: [77],
    category: "操作与反馈",
    Component: LightMixer,
  },
  {
    id: "refx-pivot-grid",
    title: "变换锚点",
    motion: "选择原点预览旋转",
    sourceFile: "pivot-grid.tsx",
    rows: [80],
    category: "操作与反馈",
    Component: PivotGrid,
  },
  {
    id: "refx-crop-window",
    title: "裁切构图",
    motion: "调整比例、缩放与位置",
    sourceFile: "crop-window.tsx",
    rows: [84],
    category: "操作与反馈",
    Component: CropWindow,
  },
  {
    id: "refx-dock-inbox",
    title: "停靠收件箱",
    motion: "切换布局、标星与已读",
    sourceFile: "dock-inbox.tsx",
    rows: [88],
    category: "操作与反馈",
    Component: DockInbox,
  },
  {
    id: "refx-task-sweep",
    title: "逐项完成",
    motion: "单选与批量顺序完成",
    sourceFile: "task-sweep.tsx",
    rows: [15],
    category: "操作与反馈",
    Component: TaskSweep,
  },
  {
    id: "refx-folio-tabs",
    title: "侧签画册",
    motion: "按签翻页或点击下一页",
    sourceFile: "folio-tabs.tsx",
    rows: [20, 37, 73],
    category: "操作与反馈",
    Component: FolioTabs,
  },
  {
    id: "refx-depth-deck",
    title: "纵深画廊",
    motion: "滚轮穿行与放大",
    sourceFile: "depth-deck.tsx",
    rows: [40, 72],
    category: "操作与反馈",
    Component: DepthDeck,
  },
  {
    id: "refx-split-order",
    title: "分栏换序",
    motion: "调节分界与交换位置",
    sourceFile: "split-order.tsx",
    rows: [74],
    category: "操作与反馈",
    Component: SplitOrder,
  },
  {
    id: "refx-focus-lens",
    title: "随动透镜",
    motion: "移动与锁定局部放大",
    sourceFile: "focus-lens.tsx",
    rows: [12, 26],
    category: "操作与反馈",
    Component: FocusLens,
  },
  {
    id: "refx-point-latch",
    title: "磁点定位",
    motion: "按住拖动、松手固定、点击释放",
    sourceFile: "point-latch.tsx",
    rows: [34],
    category: "操作与反馈",
    Component: PointLatch,
  },
  {
    id: "refx-petal-field",
    title: "花瓣感应",
    motion: "靠近开合、横向转动",
    sourceFile: "petal-field.tsx",
    rows: [30, 68],
    category: "操作与反馈",
    Component: PetalField,
  },
  {
    id: "refx-blink-follower",
    title: "视线追踪",
    motion: "移动视线并眨眼",
    sourceFile: "blink-follower.tsx",
    rows: [54],
    category: "操作与反馈",
    Component: BlinkFollower,
  },
  {
    id: "refx-reflect-disc",
    title: "刻纹反光",
    motion: "控制入射点与反射方向",
    sourceFile: "reflect-disc.tsx",
    rows: [18, 32],
    category: "操作与反馈",
    Component: ReflectDisc,
  },
  {
    id: "refx-facet-light",
    title: "折面灯阵",
    motion: "指向局部折射",
    sourceFile: "facet-light.tsx",
    rows: [51],
    category: "操作与反馈",
    Component: FacetLight,
  },
  {
    id: "refx-merge-orbs",
    title: "融合色团",
    motion: "合拢、拉开与配色",
    sourceFile: "merge-orbs.tsx",
    rows: [31, 71],
    category: "操作与反馈",
    Component: MergeOrbs,
  },
  {
    id: "refx-press-vortex",
    title: "按压旋涡",
    motion: "按下扭转、松开复原",
    sourceFile: "press-vortex.tsx",
    rows: [69],
    category: "操作与反馈",
    Component: PressVortex,
  },
  {
    id: "refx-relief-route",
    title: "路线投影",
    motion: "切换平面、高程与球面",
    sourceFile: "relief-route.tsx",
    rows: [5],
    category: "操作与反馈",
    Component: ReliefRoute,
  },
  {
    id: "refx-orbit-picker",
    title: "环绕选项",
    motion: "旋转与点选",
    sourceFile: "orbit-picker.tsx",
    rows: [8, 46],
    category: "操作与反馈",
    Component: OrbitPicker,
  },
  {
    id: "refx-layer-move",
    title: "分层画布",
    motion: "拖动图层与独立显隐",
    sourceFile: "layer-move.tsx",
    rows: [87],
    category: "操作与反馈",
    Component: LayerMove,
  },
] as const;
