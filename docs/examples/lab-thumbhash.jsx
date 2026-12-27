// npm install react@19 react-dom@19 thumbhash@0.1.1
import React, { useState } from "react";

import { rgbaToThumbHash, thumbHashToDataURL } from "thumbhash";
function ImageDemo() {
  const [ready, set] = useState(false);
  const [urls] = useState(() => {
    let c = document.createElement("canvas");
    c.width = 90;
    c.height = 54;
    let a = c.getContext("2d");
    a.fillStyle = "#d2e7fc";
    a.fillRect(0, 0, 90, 54);
    a.fillStyle = "#ed9857";
    a.beginPath();
    a.arc(60, 21, 14, 0, Math.PI * 2);
    a.fill();
    a.fillStyle = "#19575c";
    a.beginPath();
    a.moveTo(0, 24);
    a.lineTo(90, 46);
    a.lineTo(90, 54);
    a.lineTo(0, 54);
    a.fill();
    a.fillStyle = "#163450";
    a.beginPath();
    a.moveTo(0, 52);
    a.lineTo(90, 27);
    a.lineTo(90, 54);
    a.lineTo(0, 54);
    a.fill();
    return [
      thumbHashToDataURL(
        rgbaToThumbHash(90, 54, a.getImageData(0, 0, 90, 54).data),
      ),
      c.toDataURL(),
    ];
  });
  return (
    <section>
      <div
        style={{
          position: "relative",
          aspectRatio: "5/3",
          backgroundImage: "url(" + urls[0] + ")",
          backgroundSize: "cover",
        }}
      >
        <img
          style={{
            width: "100%",
            transition: "opacity .44s",
            opacity: +ready,
          }}
          src={urls[1]}
          alt="日落示意"
        />
      </div>
      <button onClick={() => set(!ready)}>
        {ready ? "显示占位" : "显示原图"}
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
        <ImageDemo />
      </div>
    </>
  );
}
