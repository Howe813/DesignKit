import * as React from "react";
const styles = `
.refx-variant-basket{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-variant-basket *{box-sizing:border-box}
.refx-variant-basket .row,.refx-variant-basket footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-variant-basket button,.refx-variant-basket input,.refx-variant-basket select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-variant-basket button{cursor:pointer;transition:transform .18s}
.refx-variant-basket button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-variant-basket button:enabled:active{transform:scale(.96)}
.refx-variant-basket button[aria-pressed=true],.refx-variant-basket button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-variant-basket button:disabled{opacity:.55;cursor:default}
.refx-variant-basket :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-variant-basket .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-variant-basket strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-variant-basket output{font-weight:600}
.refx-variant-basket footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-variant-basket .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-variant-basket .pop{animation:refx-variant-basket-pop .38s ease-out}
@keyframes refx-variant-basket-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-variant-basket *{transition:none!important;animation:none!important}}
`;
export function VariantBasket({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-variant-basket" aria-label="分色购物袋">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换配色并撤回末件</span>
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
  const [list, setList] = React.useState([] as number[]);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, list });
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
          className="art"
          style={{ filter: "hue-rotate(" + n * 90 + "deg)" }}
        />
      </div>
      <div className="row">
        {["海湾", "琥珀", "森林"].map((label, i) => (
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
      <div className="row">
        <button type="button" onClick={() => setList([...list, n])}>
          放入购物袋
        </button>
        <button
          type="button"
          disabled={!list.length}
          onClick={() => setList(list.slice(0, -1))}
        >
          移除末件
        </button>
      </div>
      <output>
        {list.length} 件 ·{" "}
        {list.map((i) => ["海湾", "琥珀", "森林"][i]).join("、")}
      </output>
    </>
  );
}
