import * as React from "react";

const styles = `.rfx-meter{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-meter *{box-sizing:border-box}
.rfx-meter button,.rfx-meter input,.rfx-meter select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-meter button{cursor:pointer;min-width:44px}
.rfx-meter button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-meter button:disabled{opacity:.55;cursor:not-allowed}
.rfx-meter button[aria-pressed=true],.rfx-meter button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-meter :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-meter .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-meter small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-meter .ruler{height:200px;overflow:auto;border-radius:10px;background:var(--wash);padding-inline:12px}
.rfx-meter .ruler div{height:44px;display:flex;align-items:center;gap:12px;cursor:pointer}
.rfx-meter .ruler div::before{content:'';width:23%;border-top:1px solid currentColor}
.rfx-meter .ruler div:nth-child(5n+1)::before{width:44%}
.rfx-meter .ruler div[data-current=true]{font-weight:700;color:var(--ink);box-shadow:inset 0 -1px currentColor}
@media(prefers-reduced-motion:reduce){.rfx-meter *,.rfx-meter *::before,.rfx-meter *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function ScrollMeter({
  count = 30,
  unit = "米",
  onRead,
}: { count?: number; unit?: string; onRead?: (n: number) => void } = {}) {
  const max = Math.max(1, Math.min(500, Math.round(count))),
    [n, set] = React.useState(0),
    [mask, shade] = React.useState(""),
    panel = React.useRef<HTMLDivElement>(null);
  function sync() {
    const el = panel.current!;
    shade(
      "linear-gradient(" +
        (el.scrollTop > 1 ? "transparent,black 28px" : "black") +
        ", " +
        (el.scrollHeight - el.scrollTop - el.clientHeight > 1
          ? "black calc(100% - 28px),transparent"
          : "black") +
        ")",
    );
  }
  React.useLayoutEffect(() => {
    const obs = new ResizeObserver(sync);
    obs.observe(panel.current!);
    sync();
    return () => obs.disconnect();
  }, [max]);
  function pick(i: number) {
    set(i);
    onRead?.(i);
  }
  return (
    <section className="rfx-meter">
      <style>{styles}</style>
      <div className="row">
        <b>深度尺</b>
        <output>
          {Math.min(max, n)} {unit}
        </output>
        <small>滚动浏览 · 方向键选中</small>
      </div>
      <div
        ref={panel}
        className="ruler"
        style={{ maskImage: mask }}
        onScroll={sync}
        tabIndex={0}
        role="slider"
        aria-label="深度"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(max, n)}
        onKeyDown={(e) => {
          const v = (
            { ArrowDown: n + 1, ArrowUp: n - 1, End: max, Home: 0 } as Record<
              string,
              number
            >
          )[e.key];
          if (v === undefined) return;
          e.preventDefault();
          const i = Math.max(0, Math.min(max, v));
          pick(i);
          e.currentTarget.scrollTop = i * 44 - 80;
        }}
      >
        {Array.from({ length: max + 1 }, (_, i) => (
          <div
            key={i}
            data-current={i === Math.min(max, n)}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") pick(i);
            }}
            onClick={() => pick(i)}
          >
            {i} {unit}
          </div>
        ))}
      </div>
    </section>
  );
}
