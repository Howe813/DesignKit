// npm install react@19 react-dom@19 ./howeg-designkit-1.5.0.tgz
import React from "react";

import { DecisionInbox } from "@howeg/designkit/visuals/decision-inbox-clean";

function Example() {
  const props = {
    decisions: ["合并重复行？", "保留原始编号？"].map((title, i) => ({
      id: String(i),
      title,
      primary: "确认",
      secondary: "跳过",
      detail: "仅修改当前预览",
    })),
  };
  return (
    <>
      <DecisionInbox {...props} />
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
