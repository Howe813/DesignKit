import * as React from "react";
const styles = `
.refx-book-spines{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-book-spines *{box-sizing:border-box}
.refx-book-spines .row,.refx-book-spines footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-book-spines button,.refx-book-spines input,.refx-book-spines select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-book-spines button{cursor:pointer;transition:transform .18s}
.refx-book-spines button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-book-spines button:enabled:active{transform:scale(.96)}
.refx-book-spines button[aria-pressed=true],.refx-book-spines button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-book-spines button:disabled{opacity:.55;cursor:default}
.refx-book-spines :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-book-spines .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-book-spines strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-book-spines output{font-weight:600}
.refx-book-spines footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-book-spines .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-book-spines .pop{animation:refx-book-spines-pop .38s ease-out}
@keyframes refx-book-spines-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-book-spines *{transition:none!important;animation:none!important}}
`;
export function BookSpines({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-book-spines" aria-label="书脊浏览">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 展开选中的书封</span>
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
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n });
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
          {["春", "夏", "秋"].map((s, i) => (
            <button
              type="button"
              key={s}
              onClick={() => setN(i)}
              aria-pressed={i === n}
              style={{
                width: i === n ? 100 : 44,
                height: 132,
                transition: "width .3s",
              }}
            >
              {s}
              {i === n ? "日手记" : ""}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
