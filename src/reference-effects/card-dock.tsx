import * as React from "react";
const styles = `
.refx-card-dock{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-card-dock *{box-sizing:border-box}
.refx-card-dock .row,.refx-card-dock footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-card-dock button,.refx-card-dock input,.refx-card-dock select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-card-dock button{cursor:pointer;transition:transform .18s}
.refx-card-dock button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-card-dock button:enabled:active{transform:scale(.96)}
.refx-card-dock button[aria-pressed=true],.refx-card-dock button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-card-dock button:disabled{opacity:.55;cursor:default}
.refx-card-dock :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-card-dock .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-card-dock strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-card-dock output{font-weight:600}
.refx-card-dock footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-card-dock .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-card-dock .pop{animation:refx-card-dock-pop .38s ease-out}
@keyframes refx-card-dock-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-card-dock *{transition:none!important;animation:none!important}}
`;
export function CardDock({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-card-dock" aria-label="读卡槽">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 插入与退出</span>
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
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-pressed={open}
          style={{
            width: 130,
            height: 80,
            transition: "transform .35s",
            transform: open ? "translateY(31px)" : "none",
          }}
        >
          {open ? "退卡" : "插入样卡"}
        </button>
        <output
          style={{
            position: "relative",
            background: "var(--paper)",
            width: 172,
            textAlign: "center",
            borderTop: "4px solid",
            padding: 16,
            pointerEvents: "none",
          }}
        >
          {open ? "已识别 · 003" : "等待读取"}
        </output>
      </div>
    </>
  );
}
