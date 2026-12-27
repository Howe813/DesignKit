// npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
import React, { useState } from "react";

import { Button } from "@howeg/designkit/visuals/button-clean";

function Example() {
  const [n, set] = useState(1);

  const props = {
    children: n === 1 ? "保存草稿" : "已保存",
    onClick: () => set(n === 1 ? 2 : 1),
  };
  return (
    <>
      <Button {...props} />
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
