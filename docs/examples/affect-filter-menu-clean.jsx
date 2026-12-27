// npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
import React from "react";

import { FilterMenu } from "@howeg/designkit/visuals/filter-menu-clean";
const opts = ["本周", "本月", "本季"].map((label) => ({
  label,
  value: label,
  id: label,
}));
function Example() {
  const props = {
    groups: [{ id: "period", label: "周期", options: opts }],
  };
  return (
    <>
      <FilterMenu {...props} />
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
