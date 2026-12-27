// npm install react@19 react-dom@19 @floating-ui/react@0.27.20
import React, { useState } from "react";

import {
  useFloating,
  offset,
  flip,
  shift,
  useHover,
  useFocus,
  useDismiss,
  useInteractions,
  autoUpdate,
} from "@floating-ui/react";
function Tip() {
  const [open, set] = useState(false);
  const { refs, context, floatingStyles } = useFloating({
    open,
    onOpenChange: set,
    placement: "top",
    middleware: [offset(10), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context),
    useFocus(context),
    useDismiss(context),
  ]);
  return (
    <>
      <button
        style={
          false
            ? { position: "absolute", top: 4, right: 4 }
            : undefined
        }
        ref={refs.setReference}
        {...getReferenceProps()}
      >
        净收入 ⓘ
      </button>
      {open && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          className="tip"
          role="tooltip"
          {...getFloatingProps()}
        >
          已扣除退款和手续费
        </div>
      )}
    </>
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
  .action {
    color: inherit;
    border: 1px solid #8893a6;
    background: white;
    padding: 12px 20px;
    border-radius: 10px;
    font: inherit;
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
}
`}</style>
      <div className="sample-stage">
        <Tip />
      </div>
    </>
  );
}
