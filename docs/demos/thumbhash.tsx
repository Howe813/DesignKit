import { useState } from "react";
import { Button } from "@howeg/designkit";
import {
  PreviewImage,
  encodePreview,
} from "@howeg/designkit/interactions/thumbhash";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [preview, toggle] = useState(false);
  const [blue, set] = useState(true);
  const hash = encodePreview(
    2,
    1,
    new Uint8Array([80, 100, 210, 255, 180, 200, 250, 255]),
  );
  const src =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240"><rect width="480" height="240" fill="' +
        (blue ? "#354dd7" : "#087153") +
        '"/><circle cx="240" cy="120" r="66" fill="white"/></svg>',
    );
  return (
    <div style={{ width: 320, maxWidth: "100%" }}>
      <PreviewImage
        alt="圆形色样"
        hash={hash}
        placeholderOnly={preview}
        src={src}
        style={{ aspectRatio: 2 }}
      />
      <Button onClick={() => toggle(!preview)}>
        {preview ? "显示原图" : "查看占位"}
      </Button>{" "}
      <Button
        onClick={() => {
          toggle(false);
          set(!blue);
        }}
      >
        切换图片
      </Button>
    </div>
  );
}
