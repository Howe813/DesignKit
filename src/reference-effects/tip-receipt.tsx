import * as React from "react";
const styles = `
.refx-tip-receipt{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-tip-receipt *{box-sizing:border-box}
.refx-tip-receipt .row,.refx-tip-receipt footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-tip-receipt button,.refx-tip-receipt input,.refx-tip-receipt select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-tip-receipt button{cursor:pointer;transition:transform .18s}
.refx-tip-receipt button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-tip-receipt button:enabled:active{transform:scale(.96)}
.refx-tip-receipt button[aria-pressed=true],.refx-tip-receipt button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-tip-receipt button:disabled{opacity:.55;cursor:default}
.refx-tip-receipt :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-tip-receipt .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-tip-receipt strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-tip-receipt output{font-weight:600}
.refx-tip-receipt footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-tip-receipt .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-tip-receipt .pop{animation:refx-tip-receipt-pop .38s ease-out}
@keyframes refx-tip-receipt-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-tip-receipt *{transition:none!important;animation:none!important}}
`;
export function TipReceipt({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-tip-receipt" aria-label="折叠消费小票">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 展开并重算服务费</span>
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
  const [open, setOpen] = React.useState(false);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, open });
  const prev = React.useRef(snapshot);
  React.useEffect(() => {
    if (snapshot !== prev.current) {
      prev.current = snapshot;
      notify?.(snapshot);
    }
  }, [notify, snapshot]);
  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        松林咖啡 · {open ? "收起" : "查看明细"}
      </button>
      {open && (
        <div className="pop">
          手冲 ¥32 + 点心 ¥18 · 服务费比例
          <div className="row">
            {["0%", "5%", "10%", "15%"].map((label, i) => (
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
        </div>
      )}
      <strong>合计 ¥{(50 + n * 2.5).toFixed(2)}</strong>
    </>
  );
}
