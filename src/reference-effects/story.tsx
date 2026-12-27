import * as React from "react";

const styles = `.rfx-story{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-story *{box-sizing:border-box}
.rfx-story button,.rfx-story input,.rfx-story select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-story button{cursor:pointer;min-width:44px}
.rfx-story button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-story button:disabled{opacity:.55;cursor:not-allowed}
.rfx-story button[aria-pressed=true],.rfx-story button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-story :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-story .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-story small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-story .viewport{height:240px;overflow:auto;border-radius:16px;background:#132940}
.rfx-story .land{height:240px;position:sticky;top:0;overflow:hidden}
.rfx-story svg{position:relative;display:block}
.rfx-story .land b{position:absolute;bottom:14px;left:16px;color:white;background:#102339de;padding:7px 12px;border-radius:10px;animation:rfx-caption .32s}
@keyframes rfx-caption{from{opacity:0;transform:translateY(10px)}}
@media(prefers-reduced-motion:reduce){.rfx-story .land svg path{transform:none}}
@media(prefers-reduced-motion:reduce){.rfx-story *,.rfx-story *::before,.rfx-story *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function SceneScrubber({
  chapters = ["凌晨 · 出发", "清晨 · 越岭", "午后 · 入海"],
  linger = 0.55,
  onChapter,
}: {
  chapters?: readonly string[];
  linger?: number;
  onChapter?: (n: number) => void;
} = {}) {
  const list = chapters.length > 1 ? chapters : ["出发", "抵达"],
    [p, set] = React.useState(0),
    pos = React.useRef(0),
    el = React.useRef<HTMLDivElement>(null),
    last = React.useRef(0);
  const scaled = p * (list.length - 1),
    idx = Math.round(scaled),
    fraction = scaled % 1,
    scene = Math.floor(scaled);
  const phase =
    (scaled +
      (Math.min(1, Math.max(0, linger)) * Math.sin(fraction * 2 * Math.PI)) /
        (2 * Math.PI)) /
    (list.length - 1);
  function jump(i: number) {
    const box = el.current!;
    box.scrollTop =
      ((box.scrollHeight - box.clientHeight) * i) / (list.length - 1);
  }
  React.useLayoutEffect(() => {
    const box = el.current!,
      obs = new ResizeObserver(() => {
        box.scrollTop = pos.current * (box.scrollHeight - box.clientHeight);
      });
    obs.observe(box);
    return () => obs.disconnect();
  }, []);
  return (
    <section className="rfx-story">
      <style>{styles}</style>
      <div className="row">
        {list.map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={i === idx}
            onClick={() => jump(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="viewport"
        role="region"
        aria-label="滚动浏览场景"
        ref={el}
        tabIndex={0}
        onScroll={(e) => {
          const b = e.currentTarget;
          pos.current = Math.min(
            1,
            Math.max(0, b.scrollTop / (b.scrollHeight - b.clientHeight)),
          );
          set(pos.current);
          const i = Math.round(pos.current * (list.length - 1));
          if (i !== last.current) {
            last.current = i;
            onChapter?.(i);
          }
        }}
      >
        <div className="land">
          {[scene, scene + 1].map((i, k) => (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                background: [
                  "linear-gradient(#112342,#996982)",
                  "linear-gradient(#6060a3,#ffb56d)",
                  "linear-gradient(#348baf,#e2f8ee)",
                ][i % 3],
                opacity: k ? fraction * fraction * (3 - 2 * fraction) : 1,
              }}
            />
          ))}
          <svg
            viewBox="0 0 500 250"
            preserveAspectRatio="xMidYMid slice"
            height="100%"
            width="100%"
            aria-hidden="true"
          >
            {Array.from({ length: 35 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 89 + phase * 65) % 500}
                cy={(i * 57) % 150}
                r={(i % 2) + 1}
                fill="white"
                opacity={0.7 * (1 - p)}
              />
            ))}
            <circle
              cx={130 + phase * 206}
              cy={168 - 108 * phase}
              r="28"
              fill="#fff5cf"
            />
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d="M0 220L120 124L184 163L300 90L452 180L590 118L660 158L828 110L980 180V300H0Z"
                fill={["#425a78", "#263955", "#132940"][i]}
                transform={
                  "translate(" +
                  -phase * (92 + 135 * i) +
                  " " +
                  (i * 34 + phase * 30) +
                  ")"
                }
              />
            ))}
            <path
              d={
                "M0 " +
                (245 - phase * 85) +
                " Q240 " +
                (196 - phase * 58) +
                " 500 " +
                (248 - phase * 83) +
                "V250H0Z"
              }
              fill="#237487"
              opacity={phase}
            />
          </svg>
          <b key={idx}>{list[idx]}</b>
        </div>
        <div aria-hidden="true" style={{ height: (list.length - 1) * 380 }} />
      </div>
      <div className="row">
        <output>滚动进度 {Math.round(p * 100)}%</output>
        <button type="button" onClick={() => jump((idx + 1) % list.length)}>
          {idx === list.length - 1 ? "回到起点" : "下一章 ↓"}
        </button>
      </div>
    </section>
  );
}
