// npm install react@19 react-dom@19 @uppy/core@6.5.0 @uppy/tus@6.0.3
import React, { useState } from "react";

import Uppy from "@uppy/core";
import Tus from "@uppy/tus";
function Transfer() {
  let [u] = useState(() => {
    let a = new Uppy().use(Tus, { endpoint: "/no-upload/" });
    a.addFile({
      name: "演示.csv",
      type: "text/csv",
      data: new Blob(["演示"]),
    });
    return a;
  });
  React.useEffect(() => () => u.destroy(), [u]);
  let [n, N] = useState(0);
  return (
    <section>
      {u.getFiles()[0].name} · 仅模拟偏移量
      <p>
        <progress max="100" value={n} /> {n}%
      </p>
      <button onClick={() => N(n === 0 ? 45 : n === 45 ? 100 : 0)}>
        {n === 0 ? "模拟中断" : n === 45 ? "从 45% 继续" : "重置"}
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
        <Transfer />
      </div>
    </>
  );
}
