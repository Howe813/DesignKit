import { useState } from "react";

import { FilePicker } from "@howeg/designkit/interactions/upload";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [count, set] = useState(0);
  return (
    <div>
      <FilePicker
        label="选择或拖入 CSV · 每份 ≤ 100 KB"
        multiple
        accept={{ "text/csv": [".csv"] }}
        maxSize={100000}
        onDrop={(files) => set(files.length)}
      />
      <output>通过 {count} 份</output>
    </div>
  );
}
