// npm install react@19 react-dom@19 react-dropzone@20.2.3
import React from "react";

import { useDropzone } from "react-dropzone";
function Drop() {
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    acceptedFiles,
    fileRejections,
  } = useDropzone({
    accept: { "text/csv": [".csv"] },
    maxSize: 102400,
  });
  return (
    <section>
      <div {...getRootProps({ className: "drop" })}>
        <input {...getInputProps()} />
        {isDragActive ? "松开放入文件" : "拖入或选择 CSV 文件"}
      </div>
      <p role="status">
        {fileRejections.length
          ? fileRejections
              .map((x) =>
                x.errors
                  .map((e) =>
                    e.code === "file-too-large"
                      ? "超过 100 KB"
                      : "仅支持 CSV",
                  )
                  .join("、"),
              )
              .join(" / ")
          : acceptedFiles.length
            ? acceptedFiles.length + " 个文件通过检查"
            : "上限 100 KB，仅在本地检查"}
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
  .drop {
    cursor: pointer;
    text-align: center;
    border: 2px dashed #8496da;
    padding: 44px 0;
    background: #f6f8ff;
  }
}
`}</style>
      <div className="sample-stage">
        <Drop />
      </div>
    </>
  );
}
