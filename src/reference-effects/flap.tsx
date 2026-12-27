import * as React from "react";

const styles = `.rfx-flap{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-flap *{box-sizing:border-box}
.rfx-flap button,.rfx-flap input,.rfx-flap select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-flap button{cursor:pointer;min-width:44px}
.rfx-flap button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-flap button:disabled{opacity:.55;cursor:not-allowed}
.rfx-flap button[aria-pressed=true],.rfx-flap button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-flap :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-flap .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-flap small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-flap output{background:#182736;color:#dafff2;padding:0 20px;perspective:260px;border-radius:12px;position:relative;max-width:100%}
.rfx-flap b{font:700 60px/1.6 var(--dk-mono,monospace);display:block;animation:rfx-flap .44s ease-out}
.rfx-flap .leaf{position:absolute;inset:0;background:#243649;clip-path:inset(0 0 50% 0);animation:rfx-leaf .4s;transform-origin:center}
@keyframes rfx-leaf{from{transform:rotateX(-90deg)}}
.rfx-flap output::after{content:'';position:absolute;inset:50% 0 auto;border-top:2px solid #0c1824}
.rfx-flap path{stroke-dasharray:1;animation:rfx-tick .48s}
@keyframes rfx-tick{from{stroke-dashoffset:1}}
@keyframes rfx-flap{0%{transform:rotateX(-88deg)}70%{transform:rotateX(12deg)}}
@media(prefers-reduced-motion:reduce){.rfx-flap *,.rfx-flap *::before,.rfx-flap *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function FlipCounter({
  initial = 7,
  goal = 10,
  onCount,
}: { initial?: number; goal?: number; onCount?: (v: number) => void } = {}) {
  const [v, set] = React.useState(initial);
  function change(next: number) {
    set(next);
    onCount?.(next);
  }
  return (
    <section className="rfx-flap">
      <style>{styles}</style>
      <small>样例进度 · 目标 {goal}</small>
      <div className="row">
        <output aria-atomic="true">
          <b key={v} style={{ position: "relative" }}>
            {v}
            <span className="leaf" aria-hidden="true">
              {v}
            </span>
          </b>
        </output>
        {v >= goal ? (
          <svg
            aria-label="已完成"
            role="img"
            width="60"
            height="60"
            viewBox="0 0 60 60"
          >
            <path
              d="M8 31L23 46L52 14"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              stroke="var(--ink)"
              pathLength="1"
            />
          </svg>
        ) : (
          <span>还差 {goal - v}</span>
        )}
      </div>
      <div className="row">
        <button type="button" disabled={v <= 0} onClick={() => change(v - 1)}>
          减少
        </button>
        <button type="button" className="primary" onClick={() => change(v + 1)}>
          增加
        </button>
        <button type="button" onClick={() => change(initial)}>
          重置
        </button>
      </div>
    </section>
  );
}
