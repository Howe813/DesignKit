import * as React from "react";
const styles = `
.refx-trash-undo{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-trash-undo *{box-sizing:border-box}
.refx-trash-undo .row,.refx-trash-undo footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-trash-undo button,.refx-trash-undo input,.refx-trash-undo select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-trash-undo button{cursor:pointer;transition:transform .18s}
.refx-trash-undo button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-trash-undo button:enabled:active{transform:scale(.96)}
.refx-trash-undo button[aria-pressed=true],.refx-trash-undo button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-trash-undo button:disabled{opacity:.55;cursor:default}
.refx-trash-undo :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-trash-undo .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-trash-undo strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-trash-undo output{font-weight:600}
.refx-trash-undo footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-trash-undo .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-trash-undo .pop{animation:refx-trash-undo-pop .38s ease-out}
@keyframes refx-trash-undo-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-trash-undo *{transition:none!important;animation:none!important}}
`;
export function TrashUndo({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-trash-undo" aria-label="拖放回收">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 拖入回收区或点击移除</span>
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
        <div className="row">
          {["图片", "草图", "便签"].map((s, i) =>
            list.includes(i) ? null : (
              <button
                type="button"
                draggable
                onDragStart={() => setN(i)}
                onClick={() => setList([...list, i])}
                key={i}
              >
                移除{s}
              </button>
            ),
          )}
        </div>
        <div
          style={{ padding: 16, border: "2px dashed" }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (!list.includes(n)) setList([...list, n]);
          }}
        >
          回收区 · {list.length}
        </div>
        <button
          type="button"
          disabled={!list.length}
          onClick={() => setList(list.slice(0, -1))}
        >
          撤销移除
        </button>
      </div>
    </>
  );
}
