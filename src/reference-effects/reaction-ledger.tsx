import * as React from "react";
const styles = `
.refx-reaction-ledger{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-reaction-ledger *{box-sizing:border-box}
.refx-reaction-ledger .row,.refx-reaction-ledger footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-reaction-ledger button,.refx-reaction-ledger input,.refx-reaction-ledger select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-reaction-ledger button{cursor:pointer;transition:transform .18s}
.refx-reaction-ledger button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-reaction-ledger button:enabled:active{transform:scale(.96)}
.refx-reaction-ledger button[aria-pressed=true],.refx-reaction-ledger button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-reaction-ledger button:disabled{opacity:.55;cursor:default}
.refx-reaction-ledger :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-reaction-ledger .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-reaction-ledger strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-reaction-ledger output{font-weight:600}
.refx-reaction-ledger footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-reaction-ledger .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-reaction-ledger .pop{animation:refx-reaction-ledger-pop .38s ease-out}
@keyframes refx-reaction-ledger-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-reaction-ledger *{transition:none!important;animation:none!important}}
`;
export function ReactionLedger({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-reaction-ledger" aria-label="互动计数">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 累计、取消与打卡</span>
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
  const [m, setM] = React.useState(0);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, m, open });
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
        <strong className="pop" key={n + Number(open) + m}>
          {18 + n} 次击掌 · {5 + Number(open)} 人喜欢
        </strong>
        <progress value={m} max={7} />
        <output>本周 {m} 天</output>
      </div>
      <div className="row">
        <button type="button" onClick={() => setN(n + 1)}>
          击掌
        </button>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "取消喜欢" : "喜欢"}
        </button>
        <button type="button" disabled={m >= 7} onClick={() => setM(m + 1)}>
          打卡
        </button>
      </div>
    </>
  );
}
