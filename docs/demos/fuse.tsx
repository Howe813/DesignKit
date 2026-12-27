import { useState } from "react";

import { useMatches } from "@howeg/designkit/interactions/fuse";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [q, set] = useState(""),
    [data] = useState(["DesignKit", "Design tokens", "Navigation"]);
  const results = useMatches(data, q);
  return (
    <>
      <input
        className="dk-input"
        aria-label="查找"
        placeholder="搜索组件"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      <output>{results.map((r) => r.item).join("、") || "没有匹配"}</output>
    </>
  );
}
