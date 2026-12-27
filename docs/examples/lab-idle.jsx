// npm install react@19 react-dom@19 react-idle-timer@5.7.3
import React, { useState } from "react";

import { useIdleTimer } from "react-idle-timer";
function Idle() {
  let [state, S] = useState("静置 4 秒查看提醒");
  let t = useIdleTimer({
    timeout: 4000,
    promptBeforeIdle: 2000,
    onPrompt: () => S("即将超时"),
    onIdle: () => S("演示已锁定，未注销账号"),
    stopOnIdle: true,
  });
  return (
    <section>
      <p>{state}</p>
      <button
        onClick={() => {
          t.activate();
          S("静置 4 秒查看提醒");
        }}
      >
        继续体验
      </button>
    </section>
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
  small {
    color: #58657d;
  }
}
`}</style>
      <div className="sample-stage">
        <Idle />
      </div>
    </>
  );
}
