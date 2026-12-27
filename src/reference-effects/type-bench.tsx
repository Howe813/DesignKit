import * as React from "react";
const styles = `
.refx-type-bench{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-type-bench *{box-sizing:border-box}
.refx-type-bench .row,.refx-type-bench footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-type-bench button,.refx-type-bench input,.refx-type-bench select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-type-bench button{cursor:pointer;transition:transform .18s}
.refx-type-bench button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-type-bench button:enabled:active{transform:scale(.96)}
.refx-type-bench button[aria-pressed=true],.refx-type-bench button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-type-bench button:disabled{opacity:.55;cursor:default}
.refx-type-bench :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-type-bench .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-type-bench strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-type-bench output{font-weight:600}
.refx-type-bench footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-type-bench .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-type-bench .pop{animation:refx-type-bench-pop .38s ease-out}
@keyframes refx-type-bench-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-type-bench *{transition:none!important;animation:none!important}}
`;
export function TypeBench({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-type-bench" aria-label="字样实验台">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 调整字体、对齐、粗细和间距</span>
        <button
          type="button"
          onClick={() => {
            reset((v) => v + 1);
            onChange?.("复位");
          }}
        >
          复位
        </button>
      </footer>
    </section>
  );
}
function Panel({ notify }: { notify?: (value: string) => void }) {
  const [y, setY] = React.useState(50);
  const [x, setX] = React.useState(50);
  const [m, setM] = React.useState(0);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, m, x, y });
  const prev = React.useRef(snapshot);
  React.useEffect(() => {
    if (snapshot !== prev.current) {
      prev.current = snapshot;
      notify?.(snapshot);
    }
  }, [notify, snapshot]);
  return (
    <>
      <div className="row">
        {["无衬线", "衬线", "等宽"].map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="row">
        {["左", "中", "右"].map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={m === i}
            onClick={() => setM(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <label>
        字重{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <label>
        字距{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={y}
          onChange={(e) => setY(+e.target.value)}
        />
      </label>
      <div className="well">
        <strong
          style={{
            width: "100%",
            fontFamily: ["sans-serif", "serif", "monospace"][n],
            fontWeight: 100 + Math.floor(x / 12.5) * 100,
            textAlign: (["left", "center", "right"] as const)[m],
            letterSpacing: y / 8,
          }}
        >
          River 27
        </strong>
      </div>
    </>
  );
}
