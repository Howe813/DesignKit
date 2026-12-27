import * as React from "react";
const styles = `
.refx-curtain-compare{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-curtain-compare *{box-sizing:border-box}
.refx-curtain-compare .row,.refx-curtain-compare footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-curtain-compare button,.refx-curtain-compare input,.refx-curtain-compare select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-curtain-compare button{cursor:pointer;transition:transform .18s}
.refx-curtain-compare button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-curtain-compare button:enabled:active{transform:scale(.96)}
.refx-curtain-compare button[aria-pressed=true],.refx-curtain-compare button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-curtain-compare button:disabled{opacity:.55;cursor:default}
.refx-curtain-compare :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-curtain-compare .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-curtain-compare strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-curtain-compare output{font-weight:600}
.refx-curtain-compare footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-curtain-compare .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-curtain-compare .pop{animation:refx-curtain-compare-pop .38s ease-out}
@keyframes refx-curtain-compare-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-curtain-compare *{transition:none!important;animation:none!important}}
`;
export function CurtainCompare({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-curtain-compare" aria-label="双色对照">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 拖动分界线与双击居中</span>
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

  const snapshot = JSON.stringify({ x });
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
          className="art"
          style={{ position: "relative", width: "100%" }}
          onDoubleClick={() => setX(50)}
        >
          <div
            className="art"
            style={{
              position: "absolute",
              width: "100%",
              filter: "hue-rotate(135deg)",
              clipPath: "inset(0 " + (100 - x) + "% 0 0)",
            }}
          />
          <span
            style={{
              position: "absolute",
              height: "100%",
              left: x + "%",
              borderLeft: "3px solid white",
            }}
          />
        </div>
        <output>{x}%</output>
      </div>
      <label>
        分界{" "}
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
