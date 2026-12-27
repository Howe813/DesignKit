// npm install react@19 react-dom@19 sonner@2.0.8
import React from "react";

import { toast, Toaster } from "sonner";
function Toast() {
  return (
    <section>
      <Toaster expand position="bottom-center" duration={1800} />
      <button
        onClick={() => {
          toast("已加入队列");
          toast("开始核对");
          toast.promise(new Promise((r) => setTimeout(r, 950)), {
            loading: "正在合并",
            success: "已完成",
            error: "失败",
          });
        }}
      >
        批量核对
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
}
`}</style>
      <div className="sample-stage">
        <Toast />
      </div>
    </>
  );
}
