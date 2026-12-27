import { useState } from "react";
import { Button } from "@howeg/designkit";
import { Amount } from "@howeg/designkit/interactions/number";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [value, set] = useState(9820.56);
  return (
    <>
      <Amount
        style={{ fontSize: "var(--dk-size-25)" }}
        value={value}
        format={{ style: "currency", currency: "CNY" }}
      />
      <Button onClick={() => set(value > 0 ? -12045.8 : 9820.56)}>
        切换金额
      </Button>
    </>
  );
}
