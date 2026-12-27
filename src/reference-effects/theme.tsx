import * as React from "react";

const styles = `.rfx-theme{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-theme *{box-sizing:border-box}
.rfx-theme button,.rfx-theme input,.rfx-theme select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-theme button{cursor:pointer;min-width:44px}
.rfx-theme button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-theme button:disabled{opacity:.55;cursor:not-allowed}
.rfx-theme button[aria-pressed=true],.rfx-theme button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-theme :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-theme .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-theme small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-theme .panel{display:grid;position:relative;border-radius:15px;overflow:hidden}
.rfx-theme .panel>div{grid-area:1/1}
.rfx-theme .panel button{position:absolute;right:12px;top:12px}
.rfx-theme .face{padding:22px 0 0}
.rfx-theme .face small,.rfx-theme .face b{color:inherit;display:block;margin:0 18px}
.rfx-theme .face b{margin-top:40px;font-size:24px}
.rfx-theme svg{width:100%;display:block}
@media(prefers-reduced-motion:reduce){.rfx-theme *,.rfx-theme *::before,.rfx-theme *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function ThemeIris({
  initialDark = false,
  onTheme,
}: { initialDark?: boolean; onTheme?: (dark: boolean) => void } = {}) {
  const [dark, set] = React.useState(initialDark),
    layer = React.useRef<HTMLDivElement>(null),
    origin = React.useRef("50% 50%"),
    previous = React.useRef(initialDark);
  React.useLayoutEffect(() => {
    if (previous.current === dark) return;
    previous.current = dark;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = layer.current?.animate?.(
      [
        { clipPath: "circle(0 at " + origin.current + ")" },
        { clipPath: "circle(150% at " + origin.current + ")" },
      ],
      { duration: 520, easing: "cubic-bezier(.2,.7,.3,1)" },
    );
    return () => a?.cancel();
  }, [dark]);
  function face(night: boolean) {
    return (
      <div
        className="face"
        style={{
          background: night ? "#122943" : "#edf5fa",
          color: night ? "#c0ffdc" : "#153152",
        }}
      >
        <small>本地预览　/　{night ? "夜间" : "日间"}</small>
        <b>山脊观测站</b>
        <svg viewBox="0 0 320 72" aria-hidden="true">
          <circle
            cx="241"
            cy="24"
            r="17"
            fill={night ? "#ffedc2" : "#eeb258"}
          />
          <path
            d="M0 72L78 18L150 63L186 22L249 56L280 27L320 72"
            fill="currentColor"
            opacity=".32"
          />
          <path
            d="M0 72L48 46L92 55L171 30L222 66L303 40L320 72"
            fill="currentColor"
          />
        </svg>
      </div>
    );
  }
  return (
    <section className="rfx-theme">
      <style>{styles}</style>
      <div className="panel">
        <div aria-hidden="true">{face(!dark)}</div>
        <div ref={layer}>{face(dark)}</div>
        <button
          type="button"
          aria-pressed={dark}
          onClick={(e) => {
            const b = layer.current!.getBoundingClientRect(),
              t = e.currentTarget.getBoundingClientRect();
            origin.current =
              t.left +
              t.width / 2 -
              b.left +
              "px " +
              (t.top + t.height / 2 - b.top) +
              "px";
            set(!dark);
            onTheme?.(!dark);
          }}
        >
          切换主题
        </button>
      </div>
    </section>
  );
}
