import React, { useState, useEffect } from "react";
import {
  Download,
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import {
  Button,
  Dialog,
  RollingNumber,
  DataTable,
  Toast,
  Tooltip,
} from "@howeg/designkit";
import "@howeg/designkit/styles.css";
type Note = { text: string; undo?: () => void };
const Context = React.createContext((note: Note) => {});
function param(name: string) {
  return new URL(location.href).searchParams.get(name) || "";
}
function replace(key: string, v: string) {
  const url = new URL(location.href);
  if (v) url.searchParams.set(key, v);
  else url.searchParams.delete(key);
  if (location.protocol !== "file:") history.replaceState(null, "", url);
}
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
function View() {
  const [asset, setAsset] = useState(param("asset")),
    [side, setSide] = useState(param("side")),
    [detail, inspect] = useState<(typeof trades)[number]>(),
    [hover, set] = useState(-1);
  const rows = trades.filter(
    (x) => (!asset || x.asset === asset) && (!side || x.side === side),
  );
  const series = Array.from({ length: 13 }, (_, i) =>
      rows
        .filter((x) => x.time.startsWith("12/" + (14 + i)))
        .reduce((a, x) => a + x.total, 0),
    ),
    peak = Math.max(1, ...series);
  const points = series.map((v, i) => [i * 80, 155 - (v / peak) * 140]),
    line = "M" + points.map((x) => x.join(",")).join(" L");
  const notify = React.useContext(Context);
  function download() {
    const data = [Object.keys(trades[0]), ...rows.map((x) => Object.values(x))]
        .map((x) => x.join(","))
        .join("\r\n"),
      a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\ufeff" + data], { type: "text/csv" }),
    );
    a.download = "designkit-demo.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    notify({ text: "已生成 " + rows.length + " 条示例记录" });
  }
  return (
    <>
      <style>{`.market {
  color: var(--dk-text-secondary);
  font-size: var(--dk-size-14);
}
.market button {
  font-size: var(--dk-size-16);
  padding: 0;
}
.value {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 16px;
  font-size: var(--dk-size-39);
  letter-spacing: var(--dk-tracking-title);
  color: var(--dk-text);
  font-weight: 700;
}
.value small {
  font-size: var(--dk-size-16);
}
.chart + .dk-row {
  direction: ltr;
  flex-wrap: nowrap;
  font-size: min(var(--dk-size-14), 4vw);
}
.chart {
  display: block;
  width: 100%;
  height: 164px;
  color: var(--dk-action);
  margin-block: 16px 4px;
  cursor: crosshair;
}
.filters {
  margin-bottom: 16px;
  justify-content: flex-start;
}
.filters h2 {
  margin-inline-end: auto;
}
.filters select {
  width: auto;
  font-size: var(--dk-size-14);
  cursor: pointer;
}
.asset {
  color: var(--dk-action);
  font-weight: 700;
  padding: 0;
}
.asset svg {
  width: 14px;
}
.sell {
  color: var(--dk-text-secondary);
}
.dk-table td {
  padding-block: 4px;
  height: 52px;
}
.dk-table td svg {
  margin-inline-end: 4px;
}
@media(max-width:599px){.compact :is(td,th):nth-child(n+4){display:none}.chart{height:128px}.value{font-size:1.8rem}}`}</style>
      <section className="market">
        <div className="dk-row">
          <div>
            成交额（USDT）
            <Tooltip label="2026 年 12 月 14 至 26 日的模拟成交额，按筛选条件汇总。">
              ⓘ
            </Tooltip>
          </div>
          <span>12 月 14 日至 26 日　模拟数据</span>
        </div>
        <div className="value">
          <RollingNumber
            value={
              hover < 0 ? series.reduce((a, b) => a + b, 0) : series[hover]
            }
          />
          {hover >= 0 && <small>12/{14 + hover}</small>}
        </div>
        <svg
          className="chart"
          role="img"
          aria-label="每日成交额走势"
          viewBox="0 0 960 160"
          preserveAspectRatio="none"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            set(
              Math.max(
                0,
                Math.min(12, Math.round(((e.clientX - r.left) / r.width) * 12)),
              ),
            );
          }}
          onPointerLeave={() => set(-1)}
        >
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".22" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[16, 62, 108, 154].map((y) => (
            <path
              key={y}
              d={"M0 " + y + "h960"}
              stroke="var(--dk-border)"
              strokeDasharray="4 6"
            />
          ))}
          <path d={line + " L960 160 H0Z"} fill="url(#area)" />
          <path
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          {hover >= 0 && (
            <path d={"M" + hover * 80 + " 0v160"} stroke="currentColor" />
          )}
        </svg>
        <div className="dk-row">
          {[14, 17, 20, 23, 26].map((n) => (
            <span key={n}>12/{n}</span>
          ))}
        </div>
        <span className="dk-sr">
          {series.map((n, i) => "12/" + (14 + i) + " " + money(n)).join("，")}
        </span>
      </section>
      <div>
        <div className="dk-row filters">
          <h2>成交明细（{rows.length}）</h2>
          <select
            className="dk-input"
            aria-label="资产"
            value={asset}
            onChange={(e) => {
              setAsset(e.target.value);
              replace("asset", e.target.value);
            }}
          >
            <option value="">全部资产</option>
            {assets.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <select
            className="dk-input"
            aria-label="方向"
            value={side}
            onChange={(e) => {
              setSide(e.target.value);
              replace("side", e.target.value);
            }}
          >
            <option value="">全部方向</option>
            <option>买入</option>
            <option>卖出</option>
          </select>
          <Button disabled={!rows.length} onClick={download}>
            <Download />
            导出
          </Button>
        </div>
        <div className="compact">
          <DataTable
            label="成交明细"
            rows={rows}
            rowKey={(x) => x.id}
            empty={
              <Button
                onClick={() => {
                  setAsset("");
                  setSide("");
                  replace("side", "");
                  replace("asset", "");
                }}
              >
                无结果，重置条件
              </Button>
            }
            columns={[
              {
                label: "资产",
                get: (x) => x.asset,
                render: (x) => (
                  <Button
                    className="asset"
                    variant="quiet"
                    onClick={() => inspect(x)}
                  >
                    {x.asset}
                    <ChevronRight />
                  </Button>
                ),
              },
              {
                label: "方向",
                get: (x) => x.side,
                render: (x) => (
                  <span className={x.side === "买入" ? "dk-success" : "sell"}>
                    {x.side === "买入" ? <ArrowDownRight /> : <ArrowUpRight />}
                    {x.side}
                  </span>
                ),
              },
              {
                label: "成交额",
                numeric: true,
                get: (x) => x.total,
                render: (x) => <strong>{money(x.total)}</strong>,
              },
              {
                label: "价格",
                numeric: true,
                get: (x) => x.price,
                render: (x) => money(x.price),
              },
              { label: "数量", get: (x) => x.qty, numeric: true },
              { label: "时间", numeric: true, get: (x) => x.time },
            ]}
          />
        </div>
      </div>
      <Dialog
        open={!!detail}
        title="成交详情"
        onClose={() => inspect(undefined)}
      >
        {detail && (
          <>
            <h2>
              {detail.side} {detail.qty} {detail.asset}
            </h2>
            <p>价格 {money(detail.price)} USDT</p>
            <p>成交额 {money(detail.total)} USDT</p>
            <p>
              {detail.time}　订单号 {detail.id}
            </p>
            <code>{detail.id}</code>
          </>
        )}
      </Dialog>
    </>
  );
}

export default function Example() {
  const [note, set] = useState<Note>();
  return (
    <Context.Provider value={set}>
      <View />
      {note && (
        <Toast key={note.text} undo={note.undo} dismiss={() => set(undefined)}>
          {note.text}
        </Toast>
      )}
    </Context.Provider>
  );
}
