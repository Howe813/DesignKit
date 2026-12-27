import { useState } from "react";

import { CommandMenu } from "@howeg/designkit/interactions/command";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [count, set] = useState(0);
  return (
    <>
      <CommandMenu
        items={[
          {
            id: "report",
            label: "打开月报",
            href: location.protocol === "file:" ? "#ledger" : "?page=ledger",
          },
          {
            id: "new",
            label: "新增待办",
            keywords: ["创建"],
            run: () => set((n) => n + 1),
          },
        ]}
      />
      <output>待办 {count} 项</output>
    </>
  );
}
