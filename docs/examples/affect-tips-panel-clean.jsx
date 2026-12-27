// npm install react@19 react-dom@19 ./howeg-designkit-1.5.0.tgz
import React from "react";

import { TipsPanel } from "@howeg/designkit/visuals/tips-panel-clean";

function Example() {
  const props = {
    tips: [
      {
        id: "a",
        title: "保留原始编号",
        description: "将编号作为文本导入。",
        action: "知道了",
      },
    ],
  };
  return (
    <>
      <TipsPanel {...props} />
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
