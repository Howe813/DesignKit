import * as React from "react";
const styles = `
.refx-shared-cost{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-shared-cost *{box-sizing:border-box}
.refx-shared-cost .row,.refx-shared-cost footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-shared-cost button,.refx-shared-cost input,.refx-shared-cost select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-shared-cost button{cursor:pointer;transition:transform .18s}
.refx-shared-cost button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-shared-cost button:enabled:active{transform:scale(.96)}
.refx-shared-cost button[aria-pressed=true],.refx-shared-cost button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-shared-cost button:disabled{opacity:.55;cursor:default}
.refx-shared-cost :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-shared-cost .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-shared-cost strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-shared-cost output{font-weight:600}
.refx-shared-cost footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-shared-cost .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-shared-cost .pop{animation:refx-shared-cost-pop .38s ease-out}
@keyframes refx-shared-cost-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-shared-cost *{transition:none!important;animation:none!important}}
`;
export function SharedCost({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-shared-cost" aria-label="账单均分">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 调整人数并分配余分</span>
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
  const base = Math.floor(12841 / (n + 2)),
    extra = 12841 % (n + 2);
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
        <span>合计 ¥128.41 · {n + 2} 人</span>
        <strong>¥{(base / 100).toFixed(2)} / 人</strong>
        <output>
          {extra ? "其中 " + extra + " 人各多付 ¥0.01" : "正好均分"}
        </output>
      </div>
      <div className="row">
        <button type="button" onClick={() => setN(n + 1)} disabled={n >= 18}>
          增加一人
        </button>
        <button type="button" disabled={!n} onClick={() => setN(n - 1)}>
          减少一人
        </button>
      </div>
    </>
  );
}
