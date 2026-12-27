import * as React from "react";

const styles = `.rfx-signal{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-signal *{box-sizing:border-box}
.rfx-signal button,.rfx-signal input,.rfx-signal select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-signal button{cursor:pointer;min-width:44px}
.rfx-signal button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-signal button:disabled{opacity:.55;cursor:not-allowed}
.rfx-signal button[aria-pressed=true],.rfx-signal button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-signal :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-signal .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-signal small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-signal svg{width:100%;height:auto;display:block}
.rfx-signal g circle[opacity]{transform-origin:center;transform-box:fill-box;animation:rfx-ping .7s}
@keyframes rfx-ping{from{transform:scale(.6)}to{transform:scale(1.3)}}
@media(prefers-reduced-motion:reduce){.rfx-signal *,.rfx-signal *::before,.rfx-signal *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function SignalRoute({
  nodes = ["接收", "核验", "分发", "归档"],
  duration = 3600,
}: { nodes?: readonly string[]; duration?: number } = {}) {
  const labels = nodes.length > 1 ? nodes : ["起点", "终点"];
  const [p, set] = React.useState(0),
    [playing, run] = React.useState(false);
  const loc = (i: number) => [
    38 + (424 * i) / (labels.length - 1),
    i % 2 ? 58 : 134,
  ];
  const path = React.useRef<SVGPathElement>(null),
    [dot, move] = React.useState(loc(0));
  React.useLayoutEffect(() => {
    const line = path.current!,
      point = line.getPointAtLength(line.getTotalLength() * p);
    move([point.x, point.y]);
  }, [p, labels.length]);
  React.useEffect(() => {
    if (!playing) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let id = 0,
      start = performance.now(),
      from = p;
    function tick(time: number) {
      const next = reduced.matches
        ? 1
        : Math.min(1, from + (time - start) / Math.max(400, duration));
      set(next);
      if (next < 1) id = requestAnimationFrame(tick);
      else run(false);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, duration]);
  const d = labels.map((_, i) => (i ? "L" : "M") + loc(i).join(" ")).join(" "),
    active = Math.round(p * (labels.length - 1));
  return (
    <section className="rfx-signal">
      <style>{styles}</style>
      <svg viewBox="0 0 500 190" aria-hidden="true">
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          opacity=".3"
          strokeWidth="4"
        />
        <path
          ref={path}
          d={d}
          fill="none"
          stroke="var(--ink)"
          pathLength="1"
          strokeDasharray={p + " 1"}
          strokeWidth="5"
        />
        <circle
          cx={dot[0]}
          cy={dot[1]}
          r="23"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="4"
        />
        {labels.map((_, i) => (
          <g key={i} transform={"translate(" + loc(i).join(" ") + ")"}>
            {active === i && (
              <circle key={active} r="26" fill="var(--ink)" opacity=".15" />
            )}
            <circle
              r="18"
              fill="var(--paper)"
              stroke="var(--ink)"
              strokeWidth="3"
            />
            <text textAnchor="middle" y="6" fill="currentColor" fontSize="21">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="row">
        <button
          type="button"
          className="primary"
          onClick={() => {
            if (p === 1) set(0);
            run(!playing);
          }}
        >
          {playing ? "暂停" : p === 1 ? "重播" : "传输"}
        </button>
        <output>
          {active + 1} / {labels.length}　{labels[active]}
        </output>
      </div>
      <input
        type="range"
        aria-label="回放进度"
        value={Math.round(p * 100)}
        onChange={(e) => {
          run(false);
          set(+e.target.value / 100);
        }}
      />
    </section>
  );
}
