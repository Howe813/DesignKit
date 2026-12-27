import * as React from "react";
const styles = `
.refx-light-mixer{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-light-mixer *{box-sizing:border-box}
.refx-light-mixer .row,.refx-light-mixer footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-light-mixer button,.refx-light-mixer input,.refx-light-mixer select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-light-mixer button{cursor:pointer;transition:transform .18s}
.refx-light-mixer button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-light-mixer button:enabled:active{transform:scale(.96)}
.refx-light-mixer button[aria-pressed=true],.refx-light-mixer button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-light-mixer button:disabled{opacity:.55;cursor:default}
.refx-light-mixer :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-light-mixer .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-light-mixer strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-light-mixer output{font-weight:600}
.refx-light-mixer footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-light-mixer .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-light-mixer .pop{animation:refx-light-mixer-pop .38s ease-out}
@keyframes refx-light-mixer-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-light-mixer *{transition:none!important;animation:none!important}}
`;
export function LightMixer({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-light-mixer" aria-label="桌面光源">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 色温与亮度</span>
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

  const snapshot = JSON.stringify({ x, y });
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
            width: 128,
            height: 86,
            borderRadius: 50,
            background:
              "linear-gradient(120deg,#ffe5a1,hsl(" +
              (30 + 1.9 * x) +
              " 80% 65%))",
            filter: "brightness(" + (0.4 + y / 90) + ")",
          }}
        />
        <output>
          {2700 + x * 38} K · {y}%
        </output>
      </div>
      <label>
        色温{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <label>
        亮度{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={y}
          onChange={(e) => setY(+e.target.value)}
        />
      </label>
    </>
  );
}
