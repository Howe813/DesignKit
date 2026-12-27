import { useState } from "react";
import { Button } from "@howeg/designkit";
import { NoticeStack, useNotices } from "@howeg/designkit/interactions/toast";
import "@howeg/designkit/styles.css";
export default function Example() {
  const n = useNotices(),
    [count, set] = useState(0);
  return (
    <>
      <NoticeStack id={n.toasterId} />
      <Button
        onClick={() => {
          set((c) => c + 1);
          n.send("报告已归档", {
            action: { label: "撤销", onClick: () => set((c) => c - 1) },
          });
        }}
      >
        归档
      </Button>
      <Button
        onClick={() =>
          void n.track(new Promise((r) => setTimeout(r, 1200)), {
            loading: "核对中…",
            success: "已核对",
            error: "核对失败",
          })
        }
      >
        批量核对
      </Button>
      <output>已归档 {count} 份</output>
    </>
  );
}
