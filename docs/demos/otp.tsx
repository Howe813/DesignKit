import { useState } from "react";
import { Button } from "@howeg/designkit";
import { VerificationCode } from "@howeg/designkit/interactions/otp";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [code, set] = useState("");
  return (
    <>
      <VerificationCode label="演示码" value={code} onChange={set} />
      <output>
        {code.length === 6
          ? code === "021845"
            ? "匹配"
            : "请检查"
          : "等待输入"}
      </output>
      <Button onClick={() => set("")}>重置</Button>
    </>
  );
}
