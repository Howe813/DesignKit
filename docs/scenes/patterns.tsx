import React, { useState, useEffect } from "react";

import { Button, Layout, Accordion } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
const prices = [63640, 2280, 144, 9.24, 0.68],
  assets = ["BTC", "ETH", "SOL", "LINK", "XRP"];
const trades = Array.from({ length: 104 }, (_, i) => {
  const n = (i * 7 + Math.floor(i / 3)) % 5,
    price = +(prices[n] * (1 + Math.sin(i * 1.7) * 0.05)).toFixed(2),
    qty = +(
      (250 +
        Math.abs(Math.cos(i * 7)) *
          3720 *
          (1 + 0.26 * Math.sin(i * 0.14) + 0.18 * Math.cos(i * 0.32))) /
      prices[n]
    ).toFixed(5);
  return {
    id: "T" + (59182 - i),
    time:
      "12/" +
      String(26 - Math.floor(i / 8)).padStart(2, "0") +
      " " +
      String(23 - (i % 8) * 3).padStart(2, "0") +
      ":" +
      String(10 + ((i * 37) % 49)),
    asset: assets[n],
    side: i % 7 < 4 ? "买入" : "卖出",
    price,
    qty,
    total: +(qty * price).toFixed(2),
  };
});
const money = (n: number) =>
  n.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const patterns = {
  z: "Z 型",
  f: "F 型",
  grail: "圣杯",
  single: "单栏",
  accordion: "手风琴",
  dashboard: "仪表盘",
};
export default function View({
  initial = "grail",
  onKind,
}: {
  initial?: keyof typeof patterns;
  onKind?: (k: string) => void;
}) {
  const [kind, set] = useState<keyof typeof patterns>(initial),
    [asset, select] = useState(assets[0]);
  const rows = trades.filter((x) => x.asset === asset),
    total = money(rows.reduce((a, x) => a + x.total, 0));
  const name = <h2>{asset} 月报</h2>,
    summary = (
      <p>
        12 月共成交 {rows.length} 笔，合计 {total} USDT。
      </p>
    ),
    action = (
      <Button
        variant="primary"
        onClick={() => location.assign("?page=ledger&asset=" + asset)}
      >
        查看明细
      </Button>
    ),
    options = (
      <div>
        {assets.map((a) => (
          <Button
            key={a}
            variant="quiet"
            aria-pressed={asset === a}
            onClick={() => select(a)}
          >
            {a}
          </Button>
        ))}
      </div>
    );
  return (
    <>
      <style>{`.tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.stage {
  border-block: 1px solid var(--dk-border);
  padding-block: 32px;
}
`}</style>
      <div className="tabs">
        {Object.entries(patterns).map(([k, v]) => (
          <Button
            key={k}
            aria-pressed={k === kind}
            onClick={() => {
              set(k as typeof kind);
              onKind?.(k);
            }}
          >
            {v}
          </Button>
        ))}
      </div>
      <div className="stage">
        {kind === "accordion" ? (
          <Accordion
            items={assets.map((a) => ({
              title: a,
              body: (
                <p>{trades.filter((x) => x.asset === a).length} 笔模拟交易</p>
              ),
            }))}
          />
        ) : (
          <Layout kind={kind}>
            {kind === "grail" ? (
              <>
                {name}
                {options}
                {summary}
                {action}
                <small>模拟交易记录</small>
              </>
            ) : kind === "z" ? (
              <>
                {name}
                {options}
                {summary}
                {action}
              </>
            ) : kind === "dashboard" ? (
              <>
                {options}
                <div>
                  <h2>{total}</h2>成交额（USDT）
                </div>
                <div>
                  <h2>{rows.length}</h2>笔成交
                </div>
                {action}
              </>
            ) : (
              <>
                {name}
                {options}
                {summary}
                {action}
              </>
            )}
          </Layout>
        )}
      </div>
    </>
  );
}
