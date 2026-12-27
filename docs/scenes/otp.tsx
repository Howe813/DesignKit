import React, { useState, useEffect } from "react";

import { OTP } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
export default function View() {
  const [code, change] = useState("");
  return (
    <section>
      <h2>验证码</h2>
      <OTP label="输入 6 位数字" value={code} onChange={change} />
      <p role="status">
        {code.length === 6 ? "已填满，仅演示输入" : "支持粘贴带空格的数字"}
      </p>
    </section>
  );
}
