// npm install react@19 react-dom@19 react-day-picker@9.14.0
import React, { useState } from "react";

import { zhCN } from "react-day-picker/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
function Calendar() {
  let [mode, M] = useState("range"),
    [value, V] = useState();
  return (
    <div>
      {["single", "range", "multiple"].map((m, i) => (
        <button
          key={m}
          disabled={mode === m}
          onClick={() => {
            M(m);
            V(undefined);
          }}
        >
          {["单日", "区间", "多选"][i]}
        </button>
      ))}
      <DayPicker
        locale={zhCN}
        mode={mode}
        selected={value}
        onSelect={V}
        defaultMonth={new Date(2026, 11, 1)}
      />
    </div>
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
  .tip {
    background: #17203d;
    color: white;
    padding: 8px 14px;
    border-radius: 8px;
  }
  .rdp-root .rdp-month_grid {width:100%;table-layout:fixed} .rdp-root td,.rdp-root th{padding:0;border:0;text-align:center} .rdp-root .rdp-day_button{margin:auto;max-width:100%} .rdp-root{
    --rdp-day-width: min(min(11vw, calc((100vw - 96px) / 7)), 44px);
    --rdp-day_button-width: min(min(11vw, calc((100vw - 96px) / 7)), 42px);
  }
  .rdp-root button {
    padding: 0;
    min-height: 0;
  }
}
`}</style>
      <div className="sample-stage">
        <Calendar />
      </div>
    </>
  );
}
