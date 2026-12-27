import * as React from "react";
const styles = `
.refx-split-order{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-split-order *{box-sizing:border-box}
.refx-split-order .row,.refx-split-order footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-split-order button,.refx-split-order input,.refx-split-order select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-split-order button{cursor:pointer;transition:transform .18s}
.refx-split-order button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-split-order button:enabled:active{transform:scale(.96)}
.refx-split-order button[aria-pressed=true],.refx-split-order button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-split-order button:disabled{opacity:.55;cursor:default}
.refx-split-order :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-split-order .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-split-order strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-split-order output{font-weight:600}
.refx-split-order footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-split-order .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-split-order .pop{animation:refx-split-order-pop .38s ease-out}
@keyframes refx-split-order-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-split-order *{transition:none!important;animation:none!important}}
`;
export function SplitOrder({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-split-order" aria-label="分栏换序">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 调节分界与交换位置</span>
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
        <div
          style={{
            display: "grid",
            width: "100%",
            gridTemplateColumns: x + "% 1fr",
          }}
        >
          {[n, 1 - n].map((i) => (
            <div
              className="art"
              style={{
                width: "100%",
                filter: "hue-rotate(" + i * 100 + "deg)",
              }}
              key={i}
            />
          ))}
        </div>
      </div>
      <label>
        分界{" "}
        <input
          type="range"
          min="20"
          max="80"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <button type="button" onClick={() => setN(1 - n)}>
        交换次序
      </button>
    </>
  );
}
