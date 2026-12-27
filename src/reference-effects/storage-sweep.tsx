import * as React from "react";
const styles = `
.refx-storage-sweep{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-storage-sweep *{box-sizing:border-box}
.refx-storage-sweep .row,.refx-storage-sweep footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-storage-sweep button,.refx-storage-sweep input,.refx-storage-sweep select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-storage-sweep button{cursor:pointer;transition:transform .18s}
.refx-storage-sweep button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-storage-sweep button:enabled:active{transform:scale(.96)}
.refx-storage-sweep button[aria-pressed=true],.refx-storage-sweep button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-storage-sweep button:disabled{opacity:.55;cursor:default}
.refx-storage-sweep :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-storage-sweep .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-storage-sweep strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-storage-sweep output{font-weight:600}
.refx-storage-sweep footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-storage-sweep .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-storage-sweep .pop{animation:refx-storage-sweep-pop .38s ease-out}
@keyframes refx-storage-sweep-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-storage-sweep *{transition:none!important;animation:none!important}}
`;
export function StorageSweep({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-storage-sweep" aria-label="容量扫描">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 检查并还原模拟存储</span>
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
      setN(1);
      setOpen(false);
    }, 820);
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
        <strong>{(324 - n * 26).toFixed(1)} GB</strong>
        <progress max={400} value={324 - n * 26} />
        <button
          type="button"
          disabled={open}
          onClick={() => (n ? setN(0) : setOpen(true))}
        >
          {open ? "检查中" : n ? "恢复 26 GB" : "扫描清理"}
        </button>
      </div>
    </>
  );
}
