import * as React from "react";

const styles = `.rfx-spring{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-spring *{box-sizing:border-box}
.rfx-spring button,.rfx-spring input,.rfx-spring select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-spring button{cursor:pointer;min-width:44px}
.rfx-spring button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-spring button:disabled{opacity:.55;cursor:not-allowed}
.rfx-spring button[aria-pressed=true],.rfx-spring button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-spring :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-spring .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-spring small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-spring .well{height:224px;overflow:auto;scroll-behavior:smooth;border-radius:16px;background:#152a48}
.rfx-spring .cover,.rfx-spring .pad{height:224px;display:grid;place-content:center;gap:20px;text-align:center}
.rfx-spring .cover{background:repeating-linear-gradient(115deg,transparent 0 18px,#96a5bc22 19px 20px),var(--wash);font-size:20px;font-weight:600}
.rfx-spring .pad{color:white;position:sticky;bottom:0;z-index:0}
.rfx-spring .cover{position:relative;z-index:1;user-select:none;cursor:grab}
.rfx-spring .pad button{touch-action:none;user-select:none;background:#adf3cb;color:#123247;font-size:26px;font-weight:800;padding:6px 9px;border:0;border-radius:16px;cursor:grab}
.rfx-spring .pad .row{justify-content:center}.rfx-spring .pad button:enabled:hover:not(.primary):not([aria-pressed=true]){background:#86e7b5}.rfx-spring .pad button:active{transform:translateY(2px)}
.rfx-spring output{animation:rfx-word .4s ease-out}
@keyframes rfx-word{from{filter:blur(4px);opacity:0}}
@media(prefers-reduced-motion:reduce){.rfx-spring *,.rfx-spring *::before,.rfx-spring *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function SpringLetters({
  word = "PLAY",
  onBounce,
}: { word?: string; onBounce?: (index: number) => void } = {}) {
  const [last, set] = React.useState(-1),
    [seq, bump] = React.useReducer((x: number) => x + 1, 0);
  const drag = React.useRef<{ x: number; y: number; id: number } | null>(null),
    panel = React.useRef<HTMLDivElement>(null);
  function drop(b: HTMLButtonElement, i: number) {
    const offset = b.style.transform || "translateY(-24px)";
    b.style.transform = "";
    b.getAnimations().forEach((a) => a.cancel());
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      b.animate?.(
        Array.from({ length: 36 }, (_, j) => ({
          transform: offset.replace(
            /(-?[\d.]+)px/g,
            (_, n) => Number(n) * Math.exp(-j / 7) * Math.cos(j * 0.48) + "px",
          ),
        })),
        550,
      );
    set(i);
    bump();
    onBounce?.(i);
  }
  return (
    <section className="rfx-spring">
      <style>{styles}</style>
      <div
        className="well"
        role="region"
        ref={panel}
        tabIndex={0}
        aria-label="上下滚动揭幕"
      >
        <div
          className="cover"
          onPointerDown={(e) => {
            if (
              e.target !== e.currentTarget ||
              e.pointerType !== "mouse" ||
              e.button !== 0
            )
              return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = {
              x: panel.current!.scrollTop,
              y: e.clientY,
              id: e.pointerId,
            };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (
              d?.id === e.pointerId &&
              e.currentTarget.hasPointerCapture(e.pointerId)
            )
              panel.current?.scrollTo({
                top: d.x + d.y - e.clientY,
                behavior: "instant",
              });
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        >
          向上滑动揭开
          <button
            type="button"
            onClick={() => panel.current?.scrollTo({ top: 224 })}
          >
            揭开 ↓
          </button>
        </div>
        <div
          className="pad"
          onFocus={() => panel.current?.scrollTo({ top: 224 })}
        >
          <div className="row">
            {Array.from(word)
              .slice(0, 6)
              .map((c, i) => (
                <button
                  type="button"
                  key={i}
                  aria-label={"弹动 " + c}
                  onPointerDown={(e) => {
                    if (!e.isPrimary || e.button !== 0) return;
                    e.currentTarget.getAnimations().forEach((a) => a.cancel());
                    e.currentTarget.setPointerCapture(e.pointerId);
                    drag.current = {
                      x: e.clientX,
                      y: e.clientY,
                      id: e.pointerId,
                    };
                  }}
                  onPointerMove={(e) => {
                    const d = drag.current;
                    if (d?.id !== e.pointerId) return;
                    const clamp = (n: number) => Math.max(-40, Math.min(40, n));
                    e.currentTarget.style.transform =
                      "translate(" +
                      clamp(e.clientX - d.x) +
                      "px," +
                      clamp(e.clientY - d.y) +
                      "px)";
                  }}
                  onLostPointerCapture={(e) => {
                    if (drag.current?.id === e.pointerId) {
                      drag.current = null;
                      drop(e.currentTarget, i);
                    }
                  }}
                  onClick={(e) => {
                    if (e.detail === 0) drop(e.currentTarget, i);
                  }}
                >
                  {c}
                </button>
              ))}
          </div>
          <output key={seq}>
            {last < 0
              ? "拖动字块或按回车"
              : "第 " + (last + 1) + " 块 · 已回弹 " + seq + " 次"}
          </output>
        </div>
      </div>
      <button type="button" onClick={() => panel.current?.scrollTo({ top: 0 })}>
        回到顶部
      </button>
    </section>
  );
}
