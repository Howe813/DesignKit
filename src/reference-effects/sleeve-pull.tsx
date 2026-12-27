import * as React from "react";
const styles = `
.refx-sleeve-pull{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-sleeve-pull *{box-sizing:border-box}
.refx-sleeve-pull .row,.refx-sleeve-pull footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-sleeve-pull button,.refx-sleeve-pull input,.refx-sleeve-pull select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-sleeve-pull button{cursor:pointer;transition:transform .18s}
.refx-sleeve-pull button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-sleeve-pull button:enabled:active{transform:scale(.96)}
.refx-sleeve-pull button[aria-pressed=true],.refx-sleeve-pull button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-sleeve-pull button:disabled{opacity:.55;cursor:default}
.refx-sleeve-pull :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-sleeve-pull .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-sleeve-pull strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-sleeve-pull output{font-weight:600}
.refx-sleeve-pull footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-sleeve-pull .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-sleeve-pull .pop{animation:refx-sleeve-pull-pop .38s ease-out}
@keyframes refx-sleeve-pull-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-sleeve-pull *{transition:none!important;animation:none!important}}
`;
export function SleevePull({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-sleeve-pull" aria-label="唱片抽取">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 抽出唱片与切换封套</span>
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
  const [x, setX] = React.useState(50);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, x });
  const prev = React.useRef(snapshot);
  React.useEffect(() => {
    if (snapshot !== prev.current) {
      prev.current = snapshot;
      notify?.(snapshot);
    }
  }, [notify, snapshot]);
  return (
    <>
      <div className="well">
        <div style={{ position: "relative", width: 200 }}>
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              position: "absolute",
              left: x + "px",
              background:
                "repeating-radial-gradient(#172132 0 2px,#35415a 3px 4px)",
            }}
          />
          <div
            className="art"
            style={{ width: 108, filter: "hue-rotate(" + n * 70 + "deg)" }}
          />
        </div>
      </div>
      <label>
        抽出{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <div className="row">
        {["昼", "夜", "雨"].map((label, i) => (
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
    </>
  );
}
