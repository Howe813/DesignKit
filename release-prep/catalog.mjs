export function catalog(built = false) {
  const license = "DesignKit 私有示例，依赖许可见 release-prep/RIGHTS.md";
  const sources = [
    {
      id: "dk",
      name: "DesignKit 中文手册",
      url: "../",
      originalUrl: "../",
      license,
      gap: "仅自制示例，无第三方素材",
    },
  ];
  const rows = [
    ["archive", "归档与撤销", "Toast", "归档 撤销 恢复 回放", "收件箱 已归档"],
    [
      "ledger",
      "交易记录",
      "DataTable RollingNumber",
      "筛选 排序 导出",
      "结果 空状态",
    ],
    [
      "projects",
      "创建项目",
      "Dialog Field Toast",
      "新建 取消 撤销",
      "草稿 确认",
    ],
    [
      "ai",
      "AI 任务审批",
      "ActionApproval TaskProgress ToolCall",
      "审批 拒绝 重试",
      "等待 超时",
    ],
    ["forms", "输入与反馈", "Button OTP Tooltip", "输入 提交", "禁用 错误"],
    ["date", "日期与文件", "Calendar Dropzone", "选择 拖放", "选中"],
    ["sort", "排序与轮播", "Sortable Carousel", "拖动 下一页", "顺序"],
    ["nav", "导航与搜索", "Navigation CommandPalette", "搜索 返回", "焦点"],
    ["patterns", "布局模式", "Layout Accordion", "切换 展开", "折叠"],
    ["tokens", "设计变量", "Tokens", "查看", "浅色 深色"],
    ["start", "接入指南", "React CSS", "安装", "示例"],
  ];
  const items = rows.map(([key, title, component, act, state]) => ({
    id: "dk-" + key,
    sourceId: "dk",
    title,
    component,
    scene: title,
    actions: act.split(" "),
    states: state.split(" "),
    kind: "自制示例",
    source: "../?page=" + key,
    license,
    screenshot: null,
    thumbnail: null,
    interaction: built && key === "archive" ? "archive.html" : null,
    usage: "启动 npm run preview 后打开 ?page=" + key,
    limit: "仅本地模拟，按交付说明生成图帧",
    images: [],
    motion: [],
  }));
  return { version: 1, sources, items };
}
