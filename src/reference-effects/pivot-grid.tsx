import * as React from "react";
const styles = `
.refx-pivot-grid{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-pivot-grid *{box-sizing:border-box}
.refx-pivot-grid .row,.refx-pivot-grid footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-pivot-grid button,.refx-pivot-grid input,.refx-pivot-grid select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-pivot-grid button{cursor:pointer;transition:transform .18s}
.refx-pivot-grid button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-pivot-grid button:enabled:active{transform:scale(.96)}
.refx-pivot-grid button[aria-pressed=true],.refx-pivot-grid button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-pivot-grid button:disabled{opacity:.55;cursor:default}
.refx-pivot-grid :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-pivot-grid .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-pivot-grid strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-pivot-grid output{font-weight:600}
.refx-pivot-grid footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-pivot-grid .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-pivot-grid .pop{animation:refx-pivot-grid-pop .38s ease-out}
@keyframes refx-pivot-grid-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-pivot-grid *{transition:none!important;animation:none!important}}
`;
export function PivotGrid({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-pivot-grid" aria-label="变换锚点">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 选择原点预览旋转</span>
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
  const [n, setN] = React.useState(0);
  const pivot = (n % 3) * 50 + "% " + Math.floor(n / 3) * 50 + "%";
  const snapshot = JSON.stringify({ n });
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
        <div className="row">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,44px)",
              gap: 4,
            }}
          >
            {Array.from({ length: 9 }, (_, i) => (
              <button
                type="button"
                key={i}
                aria-label={"锚点 " + (i + 1)}
                aria-pressed={n === i}
                onClick={() => setN(i)}
              >
                ●
              </button>
            ))}
          </div>
          <div style={{ padding: 20 }}>
            <div
              className="art"
              style={{
                width: 86,
                height: 72,
                transformOrigin: pivot,
                transform: "rotate(18deg)",
              }}
            />
          </div>
        </div>
        <output>{pivot}</output>
      </div>
    </>
  );
}
