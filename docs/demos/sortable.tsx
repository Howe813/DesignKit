import { useState } from "react";

import { SortBoard } from "@howeg/designkit/interactions/sortable";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [lanes, set] = useState([
    { id: "todo", label: "待办", items: ["摘要", "附件"] },
    { id: "done", label: "已完成", items: [] as string[] },
  ]);
  return (
    <SortBoard
      lanes={lanes}
      itemKey={(v) => v}
      itemLabel={(v) => v}
      onChange={(next) => set(next)}
    />
  );
}
