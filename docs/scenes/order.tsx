import React, { useState, useEffect } from "react";

import { Sortable } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
export default function View({
  initial = ["检查数据", "汇总成交额", "发送报告"],
  onOrder,
}: { initial?: string[]; onOrder?: (rows: string[]) => void } = {}) {
  const [list, set] = useState(initial);
  return (
    <section>
      <h2>报告步骤</h2>
      <Sortable
        items={list}
        onChange={(v) => {
          set(v);
          onOrder?.(v);
        }}
      />
    </section>
  );
}
