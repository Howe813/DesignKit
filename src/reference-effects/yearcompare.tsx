// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-yearcompare{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-yearcompare *{box-sizing:border-box}
.rfx-yearcompare :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-yearcompare button{min-width:44px;cursor:pointer}
.rfx-yearcompare button:disabled{opacity:.6;cursor:not-allowed}
.rfx-yearcompare button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-yearcompare button:enabled:active{transform:translateY(1px)}
.rfx-yearcompare button[aria-pressed=true],.rfx-yearcompare button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-yearcompare :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-yearcompare .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-yearcompare small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-yearcompare strong{font-size:var(--dk-size-20,20px)}
.rfx-yearcompare .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-yearcompare :is(fieldset,div,label,details){min-width:0}
.rfx-yearcompare :is(textarea,select){max-width:100%;display:block}
.rfx-yearcompare :is(input,textarea){accent-color:var(--ink)}
.rfx-yearcompare :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-yearcompare label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-yearcompare .grow{flex:1;min-width:0}
.rfx-yearcompare :is(input[type=range],textarea){width:100%;padding:0}
.rfx-yearcompare output{color:var(--dk-text-secondary,#505c73)}
.rfx-yearcompare dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-yearcompare dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-yearcompare :is(button,summary){touch-action:manipulation}
.rfx-yearcompare summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-yearcompare *{animation:none!important;transition:none!important}}
.rfx-yearcompare svg{width:100%;height:auto;display:block}
.rfx-yearcompare .tools button{flex:1}
.rfx-yearcompare .tools b{white-space:nowrap}
.rfx-yearcompare .tip{border-inline-start:3px solid var(--ink);padding-inline-start:12px}`;
export function YearCompare() {
  const [sales, toggle] = React.useState(false),
    [i, pick] = React.useState(5);
  const series = sales
    ? [
        [41, 46, 55, 48, 62, 59, 63, 69, 78, 76, 83, 89],
        [46, 51, 42, 51, 65, 72, 78, 68, 79, 88, 96, 90],
      ]
    : [
        [51, 46, 61, 52, 69, 78, 72, 76, 78, 84, 80, 91],
        [53, 54, 65, 50, 71, 65, 78, 80, 86, 94, 92, 95],
      ];
  const totals = series.map((a) => a.reduce((a, b) => a + b)),
    unit = sales ? " 万元" : " 百单";
  const diff = (a: number, b: number) => (((b - a) * 100) / a).toFixed(1) + "%";
  return (
    <section className="rfx-yearcompare" aria-label="年度同比">
      <style>{styles}</style>
      <div className="tools">
        {["订单", "营收"].map((k, j) => (
          <button
            type="button"
            key={k}
            aria-pressed={sales === !!j}
            onClick={() => toggle(!!j)}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="tools">
        <strong>{totals[1] + unit}</strong>
        <span>全年同比 {diff(totals[0], totals[1])}</span>
        <small>本地示例</small>
      </div>
      <div className="sheet">
        <svg
          viewBox="0 0 360 145"
          aria-label={sales ? "营收面积图" : "订单对照柱图"}
          role="img"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            pick(
              Math.min(
                11,
                Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 12)),
              ),
            );
          }}
        >
          <rect
            x={i * 30}
            width="30"
            height="122"
            fill="var(--ink)"
            opacity=".13"
          />
          {series.map((values, s) => {
            const color = s ? "var(--ink)" : "var(--dk-text-secondary,#505c73)",
              path = values
                .map(
                  (v, j) => (j ? "L" : "M") + (j * 30 + 15) + " " + (120 - v),
                )
                .join(" ");
            return sales ? (
              <g key={s}>
                <path d={path + " L345 120 H15 Z"} fill={color} opacity=".14" />
                <path
                  d={path}
                  stroke={color}
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray={s ? "none" : "5 4"}
                />
                <circle
                  cx={i * 30 + 15}
                  cy={120 - values[i]}
                  r="4"
                  fill={color}
                />
              </g>
            ) : (
              values.map((v, j) => (
                <rect
                  key={j}
                  x={j * 30 + 4 + 12 * s}
                  width="10"
                  height={v}
                  y={120 - v}
                  rx="2"
                  fill={color}
                />
              ))
            );
          })}
          {series[0].map((v, j) => (
            <text
              key={j}
              x={15 + 30 * j}
              y="139"
              fontSize="12"
              textAnchor="middle"
              fill="currentColor"
            >
              {j + 1}
            </text>
          ))}
        </svg>
        <input
          type="range"
          aria-label="对比月份"
          min="1"
          max="12"
          value={i + 1}
          onChange={(e) => pick(e.target.valueAsNumber - 1)}
        />
        <output className="tip">
          {i + 1} 月 · 去年{sales ? "虚线" : "左柱"} {series[0][i] + unit}，今年
          {sales ? "实线" : "右柱"} {series[1][i] + unit}，同比{" "}
          {diff(series[0][i], series[1][i])}
        </output>
      </div>
    </section>
  );
}
