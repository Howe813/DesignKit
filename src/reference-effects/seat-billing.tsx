import * as React from "react";
const styles = `
.refx-seat-billing{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-seat-billing *{box-sizing:border-box}
.refx-seat-billing .row,.refx-seat-billing footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-seat-billing button,.refx-seat-billing input,.refx-seat-billing select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-seat-billing button{cursor:pointer;transition:transform .18s}
.refx-seat-billing button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-seat-billing button:enabled:active{transform:scale(.96)}
.refx-seat-billing button[aria-pressed=true],.refx-seat-billing button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-seat-billing button:disabled{opacity:.55;cursor:default}
.refx-seat-billing :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-seat-billing .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-seat-billing strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-seat-billing output{font-weight:600}
.refx-seat-billing footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-seat-billing .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-seat-billing .pop{animation:refx-seat-billing-pop .38s ease-out}
@keyframes refx-seat-billing-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-seat-billing *{transition:none!important;animation:none!important}}
`;
export function SeatBilling({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-seat-billing" aria-label="团队订阅">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换账期与席位</span>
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
      <div className="row">
        {["月付", "年付"].map((label, i) => (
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
      <label>
        席位{" "}
        <input
          type="range"
          min="1"
          max="60"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <div className="well">
        <strong>¥{x * (n ? 288 : 30)}</strong>
        <output>
          {x} 席 · {n ? "按年结算，已优惠 20%" : "每月结算"}
        </output>
      </div>
    </>
  );
}
