import { useRef, useState } from "react";

import { SaveAction } from "@howeg/designkit/interactions/save";
import "@howeg/designkit/styles.css";
export default function Example() {
  const attempts = useRef(0);
  const [saved, set] = useState("");
  return (
    <>
      <SaveAction
        value="十二月报告"
        submit={async (value, signal) => {
          // 内存适配器，仅首次模拟 503。
          await new Promise((done) => setTimeout(done, 300));
          signal.throwIfAborted();
          if (++attempts.current === 1) throw Error("模拟 503");
          set(value);
        }}
      />
      <output>{saved && "已保存 " + saved}</output>
    </>
  );
}
