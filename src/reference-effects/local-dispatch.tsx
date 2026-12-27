import * as React from "react";
const styles = `
.refx-local-dispatch{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-local-dispatch *{box-sizing:border-box}
.refx-local-dispatch .row,.refx-local-dispatch footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-local-dispatch button,.refx-local-dispatch input,.refx-local-dispatch select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-local-dispatch button{cursor:pointer;transition:transform .18s}
.refx-local-dispatch button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-local-dispatch button:enabled:active{transform:scale(.96)}
.refx-local-dispatch button[aria-pressed=true],.refx-local-dispatch button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-local-dispatch button:disabled{opacity:.55;cursor:default}
.refx-local-dispatch :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-local-dispatch .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-local-dispatch strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-local-dispatch output{font-weight:600}
.refx-local-dispatch footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-local-dispatch .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-local-dispatch .pop{animation:refx-local-dispatch-pop .38s ease-out}
@keyframes refx-local-dispatch-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-local-dispatch *{transition:none!important;animation:none!important}}
`;
export function LocalDispatch({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-local-dispatch" aria-label="发送反馈">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 等待与完成回执</span>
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
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      setOpen(false);
      setN((v) => v + 1);
    }, 800);
    return () => clearTimeout(t);
  }, [open]);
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
      <div className="well">
        <button type="button" disabled={open} onClick={() => setOpen(true)}>
          {open ? "处理中…" : n ? "再次模拟" : "模拟发送"}
        </button>
        <output>
          {open ? "等待本地回执" : n ? "已完成 " + n + " 次" : "未发送"}
        </output>
      </div>
    </>
  );
}
