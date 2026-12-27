import { useState } from "react";
import { Button } from "@howeg/designkit";
import { RecoveryBoundary } from "@howeg/designkit/interactions/boundary";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [bad, set] = useState(false);
  function Preview() {
    if (bad) throw Error("测试异常");
    return <Button onClick={() => set(true)}>触发预览异常</Button>;
  }
  return (
    <RecoveryBoundary onReset={() => set(false)}>
      <Preview />
    </RecoveryBoundary>
  );
}
