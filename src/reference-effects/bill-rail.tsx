import * as React from "react";
const styles = `
.refx-bill-rail{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-bill-rail *{box-sizing:border-box}
.refx-bill-rail .row,.refx-bill-rail footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-bill-rail button,.refx-bill-rail input,.refx-bill-rail select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-bill-rail button{cursor:pointer;transition:transform .18s}
.refx-bill-rail button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-bill-rail button:enabled:active{transform:scale(.96)}
.refx-bill-rail button[aria-pressed=true],.refx-bill-rail button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-bill-rail button:disabled{opacity:.55;cursor:default}
.refx-bill-rail :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-bill-rail .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-bill-rail strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-bill-rail output{font-weight:600}
.refx-bill-rail footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-bill-rail .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-bill-rail .pop{animation:refx-bill-rail-pop .38s ease-out}
@keyframes refx-bill-rail-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-bill-rail *{transition:none!important;animation:none!important}}
`;
export function BillRail({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-bill-rail" aria-label="账期横栏">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 跨日查应付款</span>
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
  const items = [[35, 96], [], [128], [68, 17, 9], [43]][n];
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
      <div className="row">
        {["周一", "周二", "周三", "周四", "周五"].map((label, i) => (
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
      <div className="well">
        <strong>¥{items.reduce((a, b) => a + b, 0)}</strong>
        <output>
          {items.length
            ? items.map((v) => "待付 ¥" + v).join(" / ")
            : "当日无账单"}
        </output>
      </div>
    </>
  );
}
