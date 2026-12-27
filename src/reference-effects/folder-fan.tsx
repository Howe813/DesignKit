import * as React from "react";
const styles = `
.refx-folder-fan{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-folder-fan *{box-sizing:border-box}
.refx-folder-fan .row,.refx-folder-fan footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-folder-fan button,.refx-folder-fan input,.refx-folder-fan select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-folder-fan button{cursor:pointer;transition:transform .18s}
.refx-folder-fan button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-folder-fan button:enabled:active{transform:scale(.96)}
.refx-folder-fan button[aria-pressed=true],.refx-folder-fan button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-folder-fan button:disabled{opacity:.55;cursor:default}
.refx-folder-fan :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-folder-fan .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-folder-fan strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-folder-fan output{font-weight:600}
.refx-folder-fan footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-folder-fan .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-folder-fan .pop{animation:refx-folder-fan-pop .38s ease-out}
@keyframes refx-folder-fan-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-folder-fan *{transition:none!important;animation:none!important}}
`;
export function FolderFan({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-folder-fan" aria-label="照片收纳箱">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 展开、选图与合上</span>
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
  const ref = React.useRef<HTMLButtonElement>(null);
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
        <div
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
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "合上" : "查看照片"} · {n + 1}
          </button>
          {open && (
            <div className="row pop" style={{ marginTop: 18 }}>
              {[0, 1, 2].map((i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={n === i}
                  className="art"
                  aria-label={"照片 " + (i + 1)}
                  style={{
                    width: 60,
                    height: 84,
                    outline: i === n ? "3px solid var(--accent)" : "none",
                    filter: "hue-rotate(" + i * 87 + "deg)",
                    transform:
                      "rotate(" +
                      (i - 1) * 9 +
                      "deg) translateY(" +
                      (i === n ? -5 : 6) +
                      "px)",
                  }}
                  onClick={() => setN(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
