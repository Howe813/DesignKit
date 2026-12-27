// npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
import React, { useRef, useState } from "react";

import { Popover } from "@howeg/designkit/visuals/popover-clean";

function Example() {
  const [open, toggle] = useState(false);
  const ref = useRef(null);
  const btn = (
    <button
      className="action"
      ref={ref}
      onClick={() => toggle(!open)}
    >
      查看详情
    </button>
  );
  const props = {
    open,
    anchor: ref,
    onClose: () => toggle(false),
    title: "变更记录",
    children: "更新了 3 个字段",
  };
  return (
    <>
      {btn}
      <Popover {...props} />
    </>
  );
}

export default function Preview() {
  return (
    <>
      <style>{`@scope (.sample-stage) {
  :scope {
    margin: 0;
    color: var(--dk-text, inherit);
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
    color: #202435;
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
}
`}</style>
      <div className="sample-stage">
        <Example />
      </div>
    </>
  );
}
