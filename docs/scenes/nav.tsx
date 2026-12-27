import { useState } from "react";
import { Navigation, Button, CommandPalette } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
export default function Navigator() {
  const [open, set] = useState(false);
  return (
    <div style={{ maxHeight: 265, overflow: "auto" }}>
      <Navigation label="示例导航">
        <Button variant="primary" onClick={() => set(true)}>
          打开命令面板
        </Button>
      </Navigation>
      <p>滚动查看顶部渐进模糊，按方向键选择命令，回车跳转。</p>
      {[
        "交易记录",
        "创建项目",
        "布局模式",
        "任务审批",
        "输入与反馈",
        "日期与文件",
      ].map((x) => (
        <p key={x} style={{ padding: 12 }}>
          {x}
        </p>
      ))}
      <CommandPalette
        open={open}
        onClose={() => set(false)}
        commands={[
          { label: "交易记录", run: () => location.assign("?page=ledger") },
          { label: "创建项目", run: () => location.assign("?page=projects") },
        ]}
      />
    </div>
  );
}
