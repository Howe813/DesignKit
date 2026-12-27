// npm install react@19 react-dom@19 cmdk@1.1.1
import React, { useState, useEffect } from "react";

import { Command } from "cmdk";
function Palette() {
  const [open, O] = useState(false),
    [page, P] = useState("概览"),
    [count, C] = useState(0);
  useEffect(() => {
    const f = (e) => {
      if (e.key === "Escape") O(false);
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        O((v) => !v);
      }
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);
  return (
    <section>
      <button onClick={() => O(!open)}>快速操作 · Ctrl / ⌘ K</button>
      <p>
        {page} · {count} 条待办
      </p>
      {open && (
        <Command label="快速操作">
          <Command.Input aria-label="搜索" autoFocus />
          <Command.List>
            <Command.Empty>无匹配</Command.Empty>
            {["打开月报", "打开概览", "新增待办"].map((x, i) => (
              <Command.Item
                key={x}
                onSelect={() => {
                  i === 2 ? C(count + 1) : P(x.slice(2));
                  O(false);
                }}
              >
                {x}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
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
  [cmdk-item] {
    padding: 12px;
    cursor: pointer;
  }
  [cmdk-input] {
    width: 100%;
  }
  [cmdk-item][aria-selected="true"] {
    background: #e8edff;
    color: #2039ac;
  }
  small {
    color: #58657d;
  }
}
`}</style>
      <div className="sample-stage">
        <Palette />
      </div>
    </>
  );
}
