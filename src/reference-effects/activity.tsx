import * as React from "react";

const styles = `.rfx-activity{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-activity *{box-sizing:border-box}
.rfx-activity button,.rfx-activity input,.rfx-activity select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-activity button{cursor:pointer;min-width:44px}
.rfx-activity button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-activity button:disabled{opacity:.55;cursor:not-allowed}
.rfx-activity button[aria-pressed=true],.rfx-activity button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-activity :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-activity .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-activity small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-activity{container-type:inline-size}
@container(max-width:354px){.rfx-activity .days{flex-wrap:wrap}.rfx-activity .days button:nth-child(n){flex:0 1 calc(25% - 4px)}.rfx-activity .days span{scale:1 .7;margin-top:-10px}.rfx-activity .days svg{width:32px}}
.rfx-activity .days{display:flex;gap:5px;overflow-x:auto;padding:6px 4px}
.rfx-activity .days button{flex:1;display:flex;flex-direction:column;justify-content:end;align-items:center;padding:8px 3px;gap:8px}
.rfx-activity .days span{width:54%;border-radius:5px 5px 1px 1px;background:currentColor;transform-origin:bottom;animation:rfx-rise .45s}
.rfx-activity .dial{width:94px}
.rfx-activity .row:last-child{display:grid;grid-template-columns:94px 1fr 94px 1fr}
@container(max-width:410px){.rfx-activity .row:last-child{grid-template-columns:94px 1fr}}
.rfx-activity svg{display:block;width:100%;max-width:94px}
.rfx-activity circle{transition:stroke-dasharray .35s}
@keyframes rfx-rise{from{transform:scaleY(0)}}
@media(prefers-reduced-motion:reduce){.rfx-activity *,.rfx-activity *::before,.rfx-activity *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function ActivityWeek({
  start = "2026-12-07",
  onDay,
}: { start?: string; onDay?: (date: string) => void } = {}) {
  const [w, week] = React.useState(0),
    [day, select] = React.useState(2);
  const date = (i: number) =>
    new Date((Date.parse(start) || 0) + (w * 7 + i) * 86400000)
      .toISOString()
      .slice(0, 10);
  const sample = (i: number) =>
    [0, 1, 2].map((j) => 32 + Math.abs((w * 41 + i * 23 + j * 19) % 68));
  const values = sample(day),
    colors = ["#eb5969", "#00a999", "#9274f7"];
  function rings(v: number[], sleep = false) {
    let from = 0;
    return (
      <svg aria-hidden="true" viewBox="0 0 100 100">
        {v.map((n, j) => {
          const offset = from;
          from += n;
          return (
            <circle
              key={j}
              cx="50"
              cy="50"
              r={sleep ? 41 : 42 - j * 13}
              fill="none"
              stroke={colors[j]}
              strokeWidth="10"
              strokeLinecap={sleep ? "butt" : "round"}
              pathLength="100"
              strokeDasharray={n + " 100"}
              strokeDashoffset={-offset}
              transform="rotate(-90 50 50)"
            />
          );
        })}
      </svg>
    );
  }
  return (
    <section className="rfx-activity">
      <style>{styles}</style>
      <div className="row">
        <button type="button" aria-label="上周" onClick={() => week(w - 1)}>
          ←
        </button>
        <b>
          {date(0).slice(5)} 至 {date(6).slice(5)}
        </b>
        <button type="button" aria-label="下周" onClick={() => week(w + 1)}>
          →
        </button>
        <small>模拟活动</small>
      </div>
      <div className="days" role="group" aria-label="日期与步数">
        {Array.from({ length: 7 }, (_, i) => (
          <button
            type="button"
            key={i}
            aria-label={date(i)}
            aria-pressed={day === i}
            onClick={() => {
              select(i);
              onDay?.(date(i));
            }}
          >
            <span style={{ height: sample(i)[0] + "px" }} key={w} />
            {rings(sample(i))}
            {date(i).slice(-2)}
          </button>
        ))}
      </div>
      <output>
        {date(day)} · {values[0] * 114} 步
      </output>
      <div className="row">
        <div className="dial">{rings(values)}</div>
        <div>
          活动 {values[0]}%<br />
          锻炼 {values[1]}%<br />
          站立 {values[2]}%
        </div>
        <div className="dial">
          {rings([values[1] * 0.3, values[2] * 0.3, values[0] * 0.4], true)}
        </div>
        <div>
          睡眠评分
          <br />
          <b>
            {Math.round(values[1] * 0.3 + values[2] * 0.3 + values[0] * 0.4)} /
            100
          </b>
        </div>
      </div>
    </section>
  );
}
