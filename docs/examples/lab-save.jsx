// npm install react@19 react-dom@19 react-hot-toast@2.6.1
import React from "react";

import { Toaster, toast } from "react-hot-toast";
function Save() {
  return (
    <>
      <Toaster />
      <button
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 650)), {
            loading: "正在模拟保存",
            success: "演示完成，未写入文件",
            error: "操作失败",
          })
        }
      >
        模拟保存
      </button>
    </>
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
}
`}</style>
      <div className="sample-stage">
        <Save />
      </div>
    </>
  );
}
