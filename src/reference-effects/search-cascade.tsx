import * as React from "react";
const styles = `
.refx-search-cascade{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-search-cascade *{box-sizing:border-box}
.refx-search-cascade .row,.refx-search-cascade footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-search-cascade button,.refx-search-cascade input,.refx-search-cascade select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-search-cascade button{cursor:pointer;transition:transform .18s}
.refx-search-cascade button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-search-cascade button:enabled:active{transform:scale(.96)}
.refx-search-cascade button[aria-pressed=true],.refx-search-cascade button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-search-cascade button:disabled{opacity:.55;cursor:default}
.refx-search-cascade :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-search-cascade .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-search-cascade strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-search-cascade output{font-weight:600}
.refx-search-cascade footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-search-cascade .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-search-cascade .pop{animation:refx-search-cascade-pop .38s ease-out}
@keyframes refx-search-cascade-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-search-cascade *{transition:none!important;animation:none!important}}
`;
export function SearchCascade({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-search-cascade" aria-label="搜索字落">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 回车后逐字下落</span>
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
      <label>
        样例搜索{" "}
        <input
          maxLength={30}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing && q)
              setOpen(true);
          }}
        />
      </label>
      <button type="button" disabled={!q} onClick={() => setOpen(true)}>
        试播
      </button>
      <div className="well">
        {open && (
          <output>
            {Array.from(q).map((c, i) => (
              <span
                className="pop"
                style={{
                  display: "inline-block",
                  animationDelay: i * 40 + "ms",
                  animationFillMode: "both",
                  transform: "translateY(" + Math.sin(i * 0.7) * 12 + "px)",
                }}
                key={i}
              >
                {c}
              </span>
            ))}
          </output>
        )}
      </div>
    </>
  );
}
