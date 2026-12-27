// npm install react@19 react-dom@19 @number-flow/react@0.6.2
import React, { useState } from "react";

import NumberFlow from "@number-flow/react";
function Num() {
  const [n, set] = useState(9820.56);
  return (
    <section>
      <small>预估总额</small>
      <h1>
        <NumberFlow
          locales="zh-CN"
          format={{ style: "currency", currency: "CNY" }}
          value={n}
        />
      </h1>
      <button onClick={() => set(n > 1 ? -12340.98 : 9820.56)}>
        切换金额
      </button>
    </section>
  );
}

export default function Preview() {
  return (
    <>
      <style>{`@scope (.sample-stage) {
  :scope {
    margin: 0;
    color: #202435;
    font:
      16px "Segoe UI",
      system-ui,
      sans-serif;
  }
  :scope {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: safe center;
    position: relative;
    min-height: 320px;
    box-sizing: border-box;
    padding: 20px;
    gap: 12px;
  }
  :scope > * {
    max-width: 100%;
  }
  button {
    cursor: pointer;
  }
  * {
    box-sizing: border-box;
  }
  button,
  input {
    font: inherit;
    min-height: 44px;
    padding: 8px 14px;
    background: white;
    color: #233376;
    border: 1px solid #929db7;
    border-radius: 8px;
  }
  button:hover {
    background: #eff3ff;
  }
  button:active {
    background: #d3dcfc;
  }
  section,
  table,
  [cmdk-root] {
    width: min(380px, 100%);
    border-collapse: collapse;
  }
  small {
    color: #58657d;
  }
  h1 {
    font-size: 34px;
    font-variant-numeric: tabular-nums;
  }
}
`}</style>
      <div className="sample-stage">
        <Num />
      </div>
    </>
  );
}
