// npm install react@19 react-dom@19 ./howeg-designkit-1.5.0.tgz
import React from "react";

import { DropdownMenu } from "@howeg/designkit/visuals/dropdown-menu-clean";
const opts = ["本周", "本月", "本季"].map((label) => ({
  label,
  value: label,
  id: label,
}));
function Example() {
  const props = {
    items: opts,
    trigger: ({ triggerProps }) => (
      <button className="action" {...triggerProps}>
        选择周期
      </button>
    ),
  };
  return (
    <>
      <DropdownMenu {...props} />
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
