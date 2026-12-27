import React, { useState, useEffect } from "react";

import { Carousel } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
export default function View({
  items = ["检查数据", "汇总成交额", "发送报告"],
}: { items?: string[] } = {}) {
  const list = items;
  return (
    <section>
      <h2>预览顺序</h2>
      <Carousel
        label="报告步骤"
        slides={list.map((x, i) => (
          <div
            style={{
              display: "grid",
              placeItems: "center",
              minHeight: 160,
              background: "var(--dk-subtle)",
            }}
            key={x}
          >
            第 {i + 1} 步　{x}
          </div>
        ))}
      />
    </section>
  );
}
