import * as React from "react";
const styles = `
.refx-crumple-sheet{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-crumple-sheet *{box-sizing:border-box}
.refx-crumple-sheet .row,.refx-crumple-sheet footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-crumple-sheet button,.refx-crumple-sheet input,.refx-crumple-sheet select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-crumple-sheet button{cursor:pointer;transition:transform .18s}
.refx-crumple-sheet button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-crumple-sheet button:enabled:active{transform:scale(.96)}
.refx-crumple-sheet button[aria-pressed=true],.refx-crumple-sheet button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-crumple-sheet button:disabled{opacity:.55;cursor:default}
.refx-crumple-sheet :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-crumple-sheet .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-crumple-sheet strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-crumple-sheet output{font-weight:600}
.refx-crumple-sheet footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-crumple-sheet .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-crumple-sheet .pop{animation:refx-crumple-sheet-pop .38s ease-out}
@keyframes refx-crumple-sheet-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-crumple-sheet *{transition:none!important;animation:none!important}}
`;
export function CrumpleSheet({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-crumple-sheet" aria-label="揉纸海报">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 收拢与还原</span>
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
          aria-label="揉纸"
          className="art"
          style={{
            transform: open ? "scale(.42) rotate(68deg)" : "none",
            clipPath: open
              ? "polygon(0 30%,36% 0,91% 9%,100% 62%,74% 92%,18% 100%)"
              : "none",
            borderRadius: open ? "48%" : "4px",
          }}
          aria-pressed={open}
          onClick={() => setOpen(!open)}
        />
        <output>{open ? "点击纸团展开" : "点击海报揉合"}</output>
      </div>
    </>
  );
}
