// npm install react@19 react-dom@19 zustand@5.1.1 zundo@2.3.0
import React from "react";

import { create } from "zustand";
import { temporal } from "zundo";

function Undo() {
  const [useCount] = React.useState(() =>
    create(temporal(() => ({ count: 0 }))),
  );
  let n = useCount((a) => a.count);
  return (
    <section>
      <h1>{n} 个图层</h1>
      <button onClick={() => useCount.setState({ count: n + 1 })}>
        添加图层
      </button>{" "}
      <button onClick={() => useCount.temporal.getState().undo()}>
        撤销
      </button>{" "}
      <button onClick={() => useCount.temporal.getState().redo()}>
        恢复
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
        <Undo />
      </div>
    </>
  );
}
