// npm install react@19 react-dom@19 sonner@2.0.8
import React, { useState } from "react";

import { Toaster, toast } from "sonner";
function Toast() {
  const [on, set] = useState(true);
  return (
    <div>
      <Toaster
        position="bottom-center"
        theme="light"
        duration={6000}
      />
      <b>季度报告</b>　
      <button
        disabled={!on}
        onClick={() => {
          set(false);
          toast("已归档季度报告", {
            action: { label: "撤销", onClick: () => set(true) },
          });
        }}
      >
        {on ? "归档" : "已归档"}
      </button>
    </div>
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
  .action {
    color: inherit;
    border: 1px solid #8893a6;
    background: white;
    padding: 12px 20px;
    border-radius: 10px;
    font: inherit;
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
}
`}</style>
      <div className="sample-stage">
        <Toast />
      </div>
    </>
  );
}
