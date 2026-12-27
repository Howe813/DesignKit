import * as React from "react";

const styles = `.rfx-trend{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-trend *{box-sizing:border-box}
.rfx-trend button,.rfx-trend input,.rfx-trend select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-trend button{cursor:pointer;min-width:44px}
.rfx-trend button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-trend button:disabled{opacity:.55;cursor:not-allowed}
.rfx-trend button[aria-pressed=true],.rfx-trend button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-trend :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-trend .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-trend small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-trend .plot{position:relative;touch-action:pan-y;cursor:crosshair;background:repeating-linear-gradient(to bottom,transparent 0 24%,var(--dk-border,#ddd) 25%)}
.rfx-trend .plot b{position:absolute;transform:translateX(-50%);background:var(--paper);padding:4px 8px;border-radius:6px}
.rfx-trend svg{display:block;width:100%}
.rfx-trend svg path:first-of-type{stroke-dasharray:1;animation:rfx-trace .75s ease-out}
@keyframes rfx-trace{from{stroke-dashoffset:1}}
@media(prefers-reduced-motion:reduce){.rfx-trend *,.rfx-trend *::before,.rfx-trend *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function TrendProbe({
  values = [24, 48, 34, 41, 74, 57, 89, 64, 78, 94],
  unit = "件",
  onInspect,
}: {
  values?: readonly number[];
  unit?: string;
  onInspect?: (index: number) => void;
} = {}) {
  const [active, set] = React.useState<number | null>(null);
  const series = values.length ? values : [0],
    n = series.length,
    top = Math.max(1, ...series),
    low = Math.min(0, ...series),
    x = (i: number) => ((i + 0.5) * 500) / n,
    y = (v: number) => 188 - (164 * (v - low)) / (top - low);
  const d = series
    .map((v, i) =>
      i
        ? "C " +
          (i * 500) / n +
          " " +
          y(series[i - 1]) +
          " " +
          (i * 500) / n +
          " " +
          y(v) +
          " " +
          x(i) +
          " " +
          y(v)
        : "M " + x(i) + " " + y(v),
    )
    .join(" ");
  function pick(i: number) {
    set(i);
    onInspect?.(i);
  }
  const a = Math.min(active ?? n - 1, n - 1);
  return (
    <section className="rfx-trend">
      <style>{styles}</style>
      <div className="row">
        <b>分时订单 · 示例</b>
        <output>
          第 {a + 1} 期　{series[a]} {unit}
        </output>
      </div>
      <div
        className="plot"
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") set(null);
        }}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          pick(
            Math.min(
              n - 1,
              Math.max(0, Math.floor(((e.clientX - b.left) * n) / b.width)),
            ),
          );
        }}
        onPointerDown={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          pick(
            Math.min(
              n - 1,
              Math.max(0, Math.floor(((e.clientX - b.left) * n) / b.width)),
            ),
          );
        }}
      >
        <svg viewBox="0 0 500 210" aria-hidden="true">
          {series.map((v, i) => (
            <rect
              key={i}
              x={x(i) - 135 / n}
              width={270 / n}
              rx="4"
              y={Math.min(y(v), y(0))}
              height={Math.abs(y(v) - y(0))}
              fill="currentColor"
              opacity={a === i ? 0.32 : 0.1}
            />
          ))}
          <path
            d={d}
            stroke="var(--ink)"
            strokeWidth="3"
            pathLength="1"
            fill="none"
          />
          <path
            d={"M" + x(a) + " 10V195"}
            stroke="currentColor"
            strokeDasharray="3 4"
          />
          <circle
            cx={x(a)}
            cy={y(series[a])}
            r="7"
            fill="var(--ink)"
            stroke="var(--paper)"
            strokeWidth="3"
          />
        </svg>
        {active !== null && (
          <b
            style={{
              left: Math.max(16, Math.min(84, x(a) / 5)) + "%",
              top: Math.max(0, y(series[a]) / 2.1 - 26) + "%",
            }}
          >
            {series[a]} {unit}
          </b>
        )}
      </div>
      <input
        aria-label="探查期数"
        type="range"
        min="1"
        max={n}
        value={a + 1}
        onChange={(e) => pick(+e.target.value - 1)}
      />
    </section>
  );
}
