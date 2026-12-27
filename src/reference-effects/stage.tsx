import * as React from "react";

const styles = `.rfx-stage{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-stage *{box-sizing:border-box}
.rfx-stage button,.rfx-stage input,.rfx-stage select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-stage button{cursor:pointer;min-width:44px}
.rfx-stage button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-stage button:disabled{opacity:.55;cursor:not-allowed}
.rfx-stage button[aria-pressed=true],.rfx-stage button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-stage :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-stage .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-stage small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-stage .stage{aspect-ratio:16/9;position:relative;overflow:hidden;border-radius:12px;background:#112137;container-type:inline-size}
.rfx-stage .slide{position:absolute;inset:0;display:flex;align-items:center;padding:8%;color:#fff;overflow:hidden}
.rfx-stage .sun{position:absolute;top:12%;width:33%;aspect-ratio:1;border-radius:50%;background:#f9cd80;animation:rfx-back .85s ease-out}
.rfx-stage .hill{position:absolute;inset:52% -10% -50%;background:#06192e;border-radius:50%;animation:rfx-back .36s ease-out}
.rfx-stage .slide b{z-index:1;font-size:9cqw;max-width:80%}
.rfx-stage .slide.shift{animation:rfx-shift .42s ease-out}
.rfx-stage .slide.fade{animation:rfx-fade .42s ease-out}
.rfx-stage .slide.zoom{animation:rfx-zoom .42s ease-out}
@keyframes rfx-back{from{transform:translateX(22%)}}
@keyframes rfx-shift{from{transform:translateX(100%)}}
@keyframes rfx-fade{from{opacity:0}}
@keyframes rfx-zoom{from{transform:scale(1.24);opacity:.2}}
@media(prefers-reduced-motion:reduce){.rfx-stage *,.rfx-stage *::before,.rfx-stage *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function SlideStage({
  titles = ["序章", "水面", "余光"],
  transition = "slide",
}: {
  titles?: readonly string[];
  transition?: "slide" | "fade" | "zoom";
} = {}) {
  const [n, set] = React.useState(0),
    [fx, choose] = React.useState(transition);
  const list = titles.length ? titles : ["序章"],
    i = n % list.length;
  function go(step: number) {
    set((i + step + list.length) % list.length);
  }
  return (
    <section className="rfx-stage">
      <style>{styles}</style>
      <div
        className="stage"
        tabIndex={0}
        role="group"
        aria-label="使用左右键换页"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            go(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div
          className={"slide " + (fx === "slide" ? "shift" : fx)}
          key={i}
          style={{ background: ["#1a3351", "#16454a", "#593843"][i % 3] }}
        >
          <div className="sun" style={{ left: 40 + (i % 3) * 13 + "%" }} />
          <div className="hill" />
          <b>{list[i]}</b>
        </div>
      </div>
      <div className="row">
        <button type="button" aria-label="上一幕" onClick={() => go(-1)}>
          ←
        </button>
        <output>
          {i + 1} / {list.length}
        </output>
        <button type="button" aria-label="下一幕" onClick={() => go(1)}>
          →
        </button>
        <select
          aria-label="转场方式"
          value={fx}
          onChange={(e) => choose(e.target.value as typeof transition)}
        >
          <option value="slide">滑动</option>
          <option value="fade">淡入</option>
          <option value="zoom">缩放</option>
        </select>
      </div>
    </section>
  );
}
