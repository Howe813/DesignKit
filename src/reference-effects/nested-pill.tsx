import * as React from "react";
const styles = `
.refx-nested-pill{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-nested-pill *{box-sizing:border-box}
.refx-nested-pill .row,.refx-nested-pill footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-nested-pill button,.refx-nested-pill input,.refx-nested-pill select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-nested-pill button{cursor:pointer;transition:transform .18s}
.refx-nested-pill button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-nested-pill button:enabled:active{transform:scale(.96)}
.refx-nested-pill button[aria-pressed=true],.refx-nested-pill button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-nested-pill button:disabled{opacity:.55;cursor:default}
.refx-nested-pill :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-nested-pill .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-nested-pill strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-nested-pill output{font-weight:600}
.refx-nested-pill footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-nested-pill .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-nested-pill .pop{animation:refx-nested-pill-pop .38s ease-out}
@keyframes refx-nested-pill-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-nested-pill *{transition:none!important;animation:none!important}}
`;
export function NestedPill({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-nested-pill" aria-label="胶囊菜单">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 深入、返回与退出</span>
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
  const ref = React.useRef<HTMLButtonElement>(null);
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
        <div
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setN(0);
              ref.current?.focus();
            }
          }}
        >
          <button
            type="button"
            ref={ref}
            aria-expanded={!!n}
            onClick={() => setN(n ? 0 : 1)}
          >
            {n ? "关闭" : "更多"}
          </button>
          {n === 1 && (
            <div className="row pop">
              <button
                type="button"
                onClick={() => {
                  setN(2);
                  ref.current?.focus();
                }}
              >
                文档 ›
              </button>
              <button
                type="button"
                onClick={() => {
                  setN(3);
                  ref.current?.focus();
                }}
              >
                设置 ›
              </button>
            </div>
          )}
          {n > 1 && (
            <div className="pop">
              <button
                type="button"
                onClick={() => {
                  setN(1);
                  ref.current?.focus();
                }}
              >
                返回
              </button>{" "}
              {n === 2 ? "最近打开 · 草稿" : "语言 · 中文"}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
