import { useState } from "react";
import { Button } from "@howeg/designkit";
import { FloatingPanel } from "@howeg/designkit/interactions/tooltip";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [period, set] = useState("本周");
  return (
    <>
      <FloatingPanel mode="tooltip" label="说明" trigger="净收入 ⓘ">
        已扣除退款
      </FloatingPanel>
      <FloatingPanel mode="hover" label="摘要" trigger="悬浮摘要">
        <strong>12 份报告</strong>
      </FloatingPanel>
      <FloatingPanel label="周期" trigger={period}>
        {(close) => (
          <div className="dk-tools">
            {["本周", "本月"].map((v) => (
              <Button
                key={v}
                onClick={() => {
                  set(v);
                  close();
                }}
              >
                {v}
              </Button>
            ))}
          </div>
        )}
      </FloatingPanel>
    </>
  );
}
