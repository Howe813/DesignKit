import * as React from "react";
const styles = `
.refx-case-queue{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-case-queue *{box-sizing:border-box}
.refx-case-queue .row,.refx-case-queue footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-case-queue button,.refx-case-queue input,.refx-case-queue select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-case-queue button{cursor:pointer;transition:transform .18s}
.refx-case-queue button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-case-queue button:enabled:active{transform:scale(.96)}
.refx-case-queue button[aria-pressed=true],.refx-case-queue button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-case-queue button:disabled{opacity:.55;cursor:default}
.refx-case-queue :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-case-queue .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-case-queue strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-case-queue output{font-weight:600}
.refx-case-queue footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-case-queue .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-case-queue .pop{animation:refx-case-queue-pop .38s ease-out}
@keyframes refx-case-queue-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-case-queue *{transition:none!important;animation:none!important}}
`;
export function CaseQueue({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-case-queue" aria-label="工单处理栈">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 保留、归档与撤销</span>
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

  const snapshot = JSON.stringify({ list });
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
        <strong className="pop" key={list.length}>
          {["修正时区", "校对标题", "恢复草稿", "处理完毕"][list.length]}
        </strong>
        <output>
          已归档 {list.filter(Boolean).length} · 已保留{" "}
          {list.filter((x) => !x).length}
        </output>
      </div>
      <div className="row">
        {["保留", "归档"].map((s, i) => (
          <button
            type="button"
            key={i}
            disabled={list.length === 3}
            onClick={() => setList([...list, i])}
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          disabled={!list.length}
          onClick={() => setList(list.slice(0, -1))}
        >
          撤销
        </button>
      </div>
    </>
  );
}
