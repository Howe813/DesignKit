import * as React from "react";
const styles = `
.refx-stub-check{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-stub-check *{box-sizing:border-box}
.refx-stub-check .row,.refx-stub-check footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-stub-check button,.refx-stub-check input,.refx-stub-check select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-stub-check button{cursor:pointer;transition:transform .18s}
.refx-stub-check button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-stub-check button:enabled:active{transform:scale(.96)}
.refx-stub-check button[aria-pressed=true],.refx-stub-check button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-stub-check button:disabled{opacity:.55;cursor:default}
.refx-stub-check :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-stub-check .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-stub-check strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-stub-check output{font-weight:600}
.refx-stub-check footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-stub-check .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-stub-check .pop{animation:refx-stub-check-pop .38s ease-out}
@keyframes refx-stub-check-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-stub-check *{transition:none!important;animation:none!important}}
`;
export function StubCheck({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-stub-check" aria-label="撕票核验">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 核验后自动恢复</span>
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
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      setOpen(false);
    }, 1800);
    return () => clearTimeout(t);
  }, [open]);
  const snapshot = JSON.stringify({ open });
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
        <strong>松林展 · A17</strong>
        <button
          type="button"
          disabled={open}
          onClick={() => setOpen(true)}
          style={{
            transition: "transform .5s",
            transform: open ? "rotate(8deg) translateY(14px)" : "none",
            borderStyle: "dashed",
          }}
        >
          {open ? "已核验 ✓" : "撕下票根"}
        </button>
      </div>
    </>
  );
}
