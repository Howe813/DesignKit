// npm install react@19 react-dom@19 ./howeg-designkit-1.5.0.tgz
import React, { useState } from "react";

import { ToolCallCard } from "@howeg/designkit/visuals/tool-call-card-clean";

function Example() {
  const [n, set] = useState(1);

  const props = {
    name: "filter_records",
    summary: "筛选待复核记录",
    status: n === 1 ? "error" : "success",
    args: { period: "本周", limit: 50 },
    result: { matched: 28 },
    error: "请求超时，请重试",
    onRetry: () => set(2),
    duration: 740,
  };
  return (
    <>
      <ToolCallCard {...props} />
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
  :scope:has(.ui-tclc),
  :scope:has(.ui-tclc__head) {
    display: block;
    padding-top: 60px;
    max-width: 580px;
    margin: auto;
  }
  :scope:has(.ui-tclc__head) > * {
    width: 100%;
  }
}
`}</style>
      <div className="sample-stage">
        <Example />
      </div>
    </>
  );
}
