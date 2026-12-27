import * as React from "react";
const styles = `
.refx-dock-inbox{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-dock-inbox *{box-sizing:border-box}
.refx-dock-inbox .row,.refx-dock-inbox footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-dock-inbox button,.refx-dock-inbox input,.refx-dock-inbox select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-dock-inbox button{cursor:pointer;transition:transform .18s}
.refx-dock-inbox button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-dock-inbox button:enabled:active{transform:scale(.96)}
.refx-dock-inbox button[aria-pressed=true],.refx-dock-inbox button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-dock-inbox button:disabled{opacity:.55;cursor:default}
.refx-dock-inbox :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-dock-inbox .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-dock-inbox strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-dock-inbox output{font-weight:600}
.refx-dock-inbox footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-dock-inbox .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-dock-inbox .pop{animation:refx-dock-inbox-pop .38s ease-out}
@keyframes refx-dock-inbox-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-dock-inbox *{transition:none!important;animation:none!important}}
`;
export function DockInbox({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-dock-inbox" aria-label="停靠收件箱">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换布局、标星与已读</span>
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
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
        {open ? "浮动" : "停靠"}
      </button>
      <div className="well">
        <div
          style={{
            display: "grid",
            width: "100%",
            gridTemplateColumns: open ? "1fr 1fr" : "1fr",
            gap: 8,
          }}
        >
          <div>项目组 · {m ? "已读" : "未读"}</div>
          <div className="row">
            <button
              type="button"
              aria-pressed={!!n}
              onClick={() => setN(1 - n)}
            >
              {n ? "取消星标" : "标星"}
            </button>
            <button type="button" onClick={() => setM(1 - m)}>
              标为{m ? "未读" : "已读"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
