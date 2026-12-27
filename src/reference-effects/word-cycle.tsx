import * as React from "react";
const styles = `
.refx-word-cycle{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-word-cycle *{box-sizing:border-box}
.refx-word-cycle .row,.refx-word-cycle footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-word-cycle button,.refx-word-cycle input,.refx-word-cycle select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-word-cycle button{cursor:pointer;transition:transform .18s}
.refx-word-cycle button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-word-cycle button:enabled:active{transform:scale(.96)}
.refx-word-cycle button[aria-pressed=true],.refx-word-cycle button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-word-cycle button:disabled{opacity:.55;cursor:default}
.refx-word-cycle :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-word-cycle .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-word-cycle strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-word-cycle output{font-weight:600}
.refx-word-cycle footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-word-cycle .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-word-cycle .pop{animation:refx-word-cycle-pop .38s ease-out}
@keyframes refx-word-cycle-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-word-cycle *{transition:none!important;animation:none!important}}
`;
export function WordCycle({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-word-cycle" aria-label="逐词显现">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 播放、停顿与循环</span>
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
  const words = ["山风", "穿过", "松林", "落在", "湖面"];
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setN((n + 1) % 5), n === 4 ? 2000 : 440);
    return () => clearTimeout(t);
  }, [n, open]);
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
        <strong>
          {words.slice(0, n + 1).map((t) => (
            <span
              className="pop"
              key={t}
              style={{ display: "inline-block", marginRight: 8 }}
            >
              {t}
            </span>
          ))}
        </strong>
      </div>
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
        {open ? "暂停" : "播放"}
      </button>
    </>
  );
}
