import * as React from "react";
const styles = `
.refx-member-restore{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-member-restore *{box-sizing:border-box}
.refx-member-restore .row,.refx-member-restore footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-member-restore button,.refx-member-restore input,.refx-member-restore select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-member-restore button{cursor:pointer;transition:transform .18s}
.refx-member-restore button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-member-restore button:enabled:active{transform:scale(.96)}
.refx-member-restore button[aria-pressed=true],.refx-member-restore button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-member-restore button:disabled{opacity:.55;cursor:default}
.refx-member-restore :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-member-restore .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-member-restore strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-member-restore output{font-weight:600}
.refx-member-restore footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-member-restore .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-member-restore .pop{animation:refx-member-restore-pop .38s ease-out}
@keyframes refx-member-restore-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-member-restore *{transition:none!important;animation:none!important}}
`;
export function MemberRestore({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-member-restore" aria-label="成员标签">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 移除与原位恢复</span>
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
        <button type="button" onClick={() => setOpen(!open)}>
          {open ? "+ 恢复 小林" : "小林 × 移除"}
        </button>
        <output>{open ? "无人参与" : "小林参与"}</output>
      </div>
    </>
  );
}
