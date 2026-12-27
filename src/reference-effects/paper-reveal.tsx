import * as React from "react";
const styles = `
.refx-paper-reveal{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-paper-reveal *{box-sizing:border-box}
.refx-paper-reveal .row,.refx-paper-reveal footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-paper-reveal button,.refx-paper-reveal input,.refx-paper-reveal select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-paper-reveal button{cursor:pointer;transition:transform .18s}
.refx-paper-reveal button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-paper-reveal button:enabled:active{transform:scale(.96)}
.refx-paper-reveal button[aria-pressed=true],.refx-paper-reveal button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-paper-reveal button:disabled{opacity:.55;cursor:default}
.refx-paper-reveal :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-paper-reveal .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-paper-reveal strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-paper-reveal output{font-weight:600}
.refx-paper-reveal footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-paper-reveal .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-paper-reveal .pop{animation:refx-paper-reveal-pop .38s ease-out}
@keyframes refx-paper-reveal-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-paper-reveal *{transition:none!important;animation:none!important}}
`;
export function PaperReveal({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-paper-reveal" aria-label="纸卡背面与票根">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 翻面、揭角与展开条码</span>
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
      <div className="row">
        {["翻面", "票根", "揭角"].map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="well">
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen(!open)}
          style={{
            width: 196,
            height: 100,
            transition: "transform .48s,clip-path .48s",
            transform: open && n === 0 ? "rotateY(180deg)" : "none",
            clipPath:
              n === 2 && !open
                ? "polygon(0 0,100% 0,100% 72%,83% 100%,0 100%)"
                : "none",
          }}
        >
          <span
            style={{
              display: "block",
              transform: open && n === 0 ? "rotateY(180deg)" : "none",
            }}
          >
            {open ? "松林 · 入口 03" : "查看通行证"}
          </span>
        </button>
        {open && n === 1 && (
          <div
            className="pop"
            style={{
              width: 150,
              height: 42,
              background:
                "repeating-linear-gradient(90deg,currentColor 0 3px,transparent 3px 7px)",
            }}
          />
        )}
      </div>
    </>
  );
}
