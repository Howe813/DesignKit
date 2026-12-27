// npm install react@19 react-dom@19 embla-carousel-react@8.6.0
import React from "react";

import useEmblaCarousel from "embla-carousel-react";
function Slides() {
  const [ref, api] = useEmblaCarousel({ loop: true });
  return (
    <section>
      <div ref={ref} style={{ overflow: "hidden" }}>
        <div style={{ display: "flex", touchAction: "pan-y" }}>
          {["一月 · 168 件", "二月 · 244 件", "三月 · 318 件"].map(
            (x, i) => (
              <div
                className="slide"
                style={{
                  background: ["#243790", "#285952", "#70374a"][i],
                }}
                key={x}
              >
                {x}
              </div>
            ),
          )}
        </div>
      </div>
      <button onClick={() => api.scrollPrev()}>上一张</button>{" "}
      <button onClick={() => api.scrollNext()}>下一张</button>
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
  .slide {
    flex: 0 0 100%;
    font-size: 25px;
    color: white;
    padding: 50px 12px;
    text-align: center;
    margin-bottom: 10px;
  }
}
`}</style>
      <div className="sample-stage">
        <Slides />
      </div>
    </>
  );
}
