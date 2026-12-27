// npm install react@19 react-dom@19 cmdk@1.1.1
import React, { useState } from "react";

import { Command } from "cmdk";
function Palette() {
  const [result, set] = useState("");
  return (
    <Command label="快速操作">
      <Command.Input aria-label="搜索操作" placeholder="搜索操作…" />
      <Command.List>
        <Command.Empty>无匹配结果，试试「报表」</Command.Empty>
        {["打开月报表", "创建筛选", "导入记录", "重置视图"].map(
          (x) => (
            <Command.Item onSelect={set} key={x}>
              {x}
            </Command.Item>
          ),
        )}
      </Command.List>
      <small>
        {result ? "选中 · " + result : "↑ ↓ 选择　Enter 确定"}
      </small>
    </Command>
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
