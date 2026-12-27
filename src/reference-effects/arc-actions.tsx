import * as React from "react";
const styles = `
.refx-arc-actions{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-arc-actions *{box-sizing:border-box}
.refx-arc-actions .row,.refx-arc-actions footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-arc-actions button,.refx-arc-actions input,.refx-arc-actions select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-arc-actions button{cursor:pointer;transition:transform .18s}
.refx-arc-actions button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-arc-actions button:enabled:active{transform:scale(.96)}
.refx-arc-actions button[aria-pressed=true],.refx-arc-actions button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-arc-actions button:disabled{opacity:.55;cursor:default}
.refx-arc-actions :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-arc-actions .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-arc-actions strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-arc-actions output{font-weight:600}
.refx-arc-actions footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-arc-actions .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-arc-actions .pop{animation:refx-arc-actions-pop .38s ease-out}
@keyframes refx-arc-actions-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-arc-actions *{transition:none!important;animation:none!important}}
`;
export function ArcActions({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-arc-actions" aria-label="扇形选择器">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 扇形展开、选择与收起</span>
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
  const [q, setQ] = React.useState("");
  const ref = React.useRef<HTMLButtonElement>(null);
  const snapshot = JSON.stringify({ q, open });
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
        <div
          style={{ height: 152, width: 210, position: "relative" }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              ref.current?.focus();
            }
          }}
        >
          <button
            type="button"
            ref={ref}
            style={{ position: "absolute", bottom: 0, left: 68, width: 76 }}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "收起" : q || "工具"}
          </button>
          {open &&
            ["笔", "线", "圆", "框", "字"].map((s, i) => (
              <button
                type="button"
                key={s}
                className="pop"
                style={{
                  position: "absolute",
                  bottom: 24 + 74 * Math.sin((i * Math.PI) / 4),
                  left: 84 - 80 * Math.cos((i * Math.PI) / 4),
                }}
                onClick={() => {
                  setQ(s);
                  setOpen(false);
                  ref.current?.focus();
                }}
              >
                {s}
              </button>
            ))}
        </div>
      </div>
    </>
  );
}
