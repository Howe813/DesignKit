// npm install react@19 react-dom@19 fuse.js@7.5.0
import React, { useState } from "react";

import Fuse from "fuse.js";
const list = ["DesignKit", "Reports", "Settings"],
  engine = new Fuse(list);
function Search() {
  const [word, W] = useState("");
  return (
    <section>
      <input
        placeholder="试试 Desgn"
        aria-label="查找"
        onChange={(e) => W(e.target.value)}
      />
      {(word ? engine.search(word).map((x) => x.item) : list).map(
        (x) => (
          <p key={x}>{x}</p>
        ),
      )}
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
        <Search />
      </div>
    </>
  );
}
