// npm install react@19 react-dom@19 input-otp@1.5.0
import React, { useState } from "react";

import { OTPInput } from "input-otp";
function Otp() {
  const [value, set] = useState("");
  return (
    <section>
      <p>输入演示码 021845</p>
      <OTPInput
        aria-label="演示码"
        maxLength={6}
        value={value}
        onChange={set}
        render={({ slots }) => (
          <div className="slots">
            {slots.map((s, i) => (
              <span key={i} className={s.isActive ? "active" : ""}>
                {s.char}
              </span>
            ))}
          </div>
        )}
      />
      <p role="status">
        {value.length === 6
          ? value === "021845"
            ? "验证通过"
            : "验证码有误，请重试"
          : "仅限本地演示"}
      </p>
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
  .slots {
    display: flex;
    gap: 4px;
  }
  .slots span {
    width: min(48px, 11vw);
    height: 54px;
    text-align: center;
    line-height: 54px;
    font-size: 24px;
    border: 1px solid #929db7;
    border-radius: 8px;
  }
  .active {
    outline: 2px solid blue;
  }
}
`}</style>
      <div className="sample-stage">
        <Otp />
      </div>
    </>
  );
}
