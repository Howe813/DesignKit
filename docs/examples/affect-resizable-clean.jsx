// npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
import React from "react";

import {
  ResizablePanelGroup,
  ResizablePanel as P,
  ResizableHandle as H,
} from "@howeg/designkit/visuals/resizable-clean";

function Example() {
  const props = {
    style: { height: 110, width: "100%" },
    children: (
      <>
        <P>原始记录</P>
        <H withHandle />
        <P>变更明细</P>
      </>
    ),
  };
  return (
    <>
      <ResizablePanelGroup {...props} />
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
