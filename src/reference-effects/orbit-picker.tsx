import * as React from "react";
const styles = `
.refx-orbit-picker{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-orbit-picker *{box-sizing:border-box}
.refx-orbit-picker .row,.refx-orbit-picker footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-orbit-picker button,.refx-orbit-picker input,.refx-orbit-picker select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-orbit-picker button{cursor:pointer;transition:transform .18s}
.refx-orbit-picker button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-orbit-picker button:enabled:active{transform:scale(.96)}
.refx-orbit-picker button[aria-pressed=true],.refx-orbit-picker button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-orbit-picker button:disabled{opacity:.55;cursor:default}
.refx-orbit-picker :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-orbit-picker .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-orbit-picker strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-orbit-picker output{font-weight:600}
.refx-orbit-picker footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-orbit-picker .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-orbit-picker .pop{animation:refx-orbit-picker-pop .38s ease-out}
@keyframes refx-orbit-picker-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-orbit-picker *{transition:none!important;animation:none!important}}
`;
export function OrbitPicker({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-orbit-picker" aria-label="环绕选项">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 旋转与点选</span>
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
        <div style={{ position: "relative", height: 162, width: 218 }}>
          {["☀", "☂", "☾", "❄", "♢", "♧"].map((s, i) => {
            const a = (i * Math.PI) / 3 + x * 0.06;
            return (
              <button
                type="button"
                key={i}
                style={{
                  position: "absolute",
                  left: 86 + 82 * Math.cos(a),
                  top: 58 + 58 * Math.sin(a),
                  transition: "all .22s",
                  fontSize: 20,
                  padding: 0,
                }}
                aria-pressed={n === i}
                onClick={() => setN(i)}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>
      <label>
        旋转{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
    </>
  );
}
