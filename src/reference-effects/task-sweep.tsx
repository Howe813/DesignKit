import * as React from "react";
const styles = `
.refx-task-sweep{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-task-sweep *{box-sizing:border-box}
.refx-task-sweep .row,.refx-task-sweep footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-task-sweep button,.refx-task-sweep input,.refx-task-sweep select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-task-sweep button{cursor:pointer;transition:transform .18s}
.refx-task-sweep button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-task-sweep button:enabled:active{transform:scale(.96)}
.refx-task-sweep button[aria-pressed=true],.refx-task-sweep button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-task-sweep button:disabled{opacity:.55;cursor:default}
.refx-task-sweep :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-task-sweep .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-task-sweep strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-task-sweep output{font-weight:600}
.refx-task-sweep footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-task-sweep .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-task-sweep .pop{animation:refx-task-sweep-pop .38s ease-out}
@keyframes refx-task-sweep-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-task-sweep *{transition:none!important;animation:none!important}}
`;
export function TaskSweep({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-task-sweep" aria-label="逐项完成">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 单选与批量顺序完成</span>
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
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      const i = [0, 1, 2, 3].find((k) => !list.includes(k));
      if (i === undefined) setOpen(false);
      else setList([...list, i]);
    }, 240);
    return () => clearTimeout(t);
  }, [open, list]);
  const snapshot = JSON.stringify({ open, list });
  const prev = React.useRef(snapshot);
  React.useEffect(() => {
    if (snapshot !== prev.current) {
      prev.current = snapshot;
      notify?.(snapshot);
    }
  }, [notify, snapshot]);
  return (
    <>
      <button
        type="button"
        disabled={open}
        onClick={() => (list.length === 4 ? setList([]) : setOpen(true))}
      >
        {list.length === 4 ? "重新开始" : "依次完成"}
      </button>
      {["确认日期", "准备场地", "核对名单", "检查设备"].map((s, i) => (
        <button
          type="button"
          key={s}
          disabled={open}
          aria-pressed={list.includes(i)}
          onClick={() =>
            setList(
              list.includes(i) ? list.filter((v) => v !== i) : [...list, i],
            )
          }
        >
          {list.includes(i) ? "✓ " : ""}
          {s}
        </button>
      ))}
    </>
  );
}
