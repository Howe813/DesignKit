import * as React from "react";
const styles = `
.refx-conversation-beacons{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-conversation-beacons *{box-sizing:border-box}
.refx-conversation-beacons .row,.refx-conversation-beacons footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-conversation-beacons button,.refx-conversation-beacons input,.refx-conversation-beacons select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-conversation-beacons button{cursor:pointer;transition:transform .18s}
.refx-conversation-beacons button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-conversation-beacons button:enabled:active{transform:scale(.96)}
.refx-conversation-beacons button[aria-pressed=true],.refx-conversation-beacons button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-conversation-beacons button:disabled{opacity:.55;cursor:default}
.refx-conversation-beacons :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-conversation-beacons .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-conversation-beacons strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-conversation-beacons output{font-weight:600}
.refx-conversation-beacons footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-conversation-beacons .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-conversation-beacons .pop{animation:refx-conversation-beacons-pop .38s ease-out}
@keyframes refx-conversation-beacons-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-conversation-beacons *{transition:none!important;animation:none!important}}
`;
export function ConversationBeacons({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-conversation-beacons" aria-label="对话指示灯">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换说话方与静音</span>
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
      <div className="well">
        <div className="row">
          {["我", "助手"].map((s, i) => (
            <button
              type="button"
              key={s}
              aria-pressed={n === i + 1}
              style={{
                width: 84,
                height: 84,
                borderRadius: "50%",
                boxShadow:
                  n === i + 1 ? "0 0 0 7px var(--dk-border,#ced7ec)" : "none",
              }}
              onClick={() => setN((n + 1) % 3)}
            >
              {s}
            </button>
          ))}
        </div>
        <output key={n} className="pop">
          {["待机", "倾听", "回应"][n]}
          {open ? " · 静音" : ""}
        </output>
      </div>
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
        静音
      </button>
    </>
  );
}
