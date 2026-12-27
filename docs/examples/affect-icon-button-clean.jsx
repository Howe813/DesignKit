// npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
import React, { useState } from "react";

import { IconButton } from "@howeg/designkit/visuals/icon-button-clean";

function Example() {
  const [n, set] = useState(1);

  const props = {
    icon: n === 1 ? "＋" : "✓",
    label: "添加",
    onClick: () => set(2),
  };
  return (
    <>
      <IconButton {...props} />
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
