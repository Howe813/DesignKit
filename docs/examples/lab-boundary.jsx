// npm install react@19 react-dom@19 react-error-boundary@6.1.7
import React, { useState } from "react";

import { ErrorBoundary } from "react-error-boundary";
function Fault() {
  throw Error("模拟错误");
}
function Guard() {
  const [fail, F] = useState(false);
  return (
    <ErrorBoundary
      onReset={() => F(false)}
      fallbackRender={({ resetErrorBoundary }) => (
        <section>
          <p>预览出现错误，其他区域仍可用。</p>
          <button onClick={resetErrorBoundary}>重试</button>
        </section>
      )}
    >
      {fail ? (
        <Fault />
      ) : (
        <button onClick={() => F(true)}>触发预览异常</button>
      )}
    </ErrorBoundary>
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
        <Guard />
      </div>
    </>
  );
}
