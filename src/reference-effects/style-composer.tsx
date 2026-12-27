import * as React from "react";
const styles = `
.refx-style-composer{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-style-composer *{box-sizing:border-box}
.refx-style-composer .row,.refx-style-composer footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-style-composer button,.refx-style-composer input,.refx-style-composer select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-style-composer button{cursor:pointer;transition:transform .18s}
.refx-style-composer button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-style-composer button:enabled:active{transform:scale(.96)}
.refx-style-composer button[aria-pressed=true],.refx-style-composer button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-style-composer button:disabled{opacity:.55;cursor:default}
.refx-style-composer :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-style-composer .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-style-composer strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-style-composer output{font-weight:600}
.refx-style-composer footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-style-composer .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-style-composer .pop{animation:refx-style-composer-pop .38s ease-out}
@keyframes refx-style-composer-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-style-composer *{transition:none!important;animation:none!important}}
`;
export function StyleComposer({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-style-composer" aria-label="风格组合">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 限定三项后生成本地描述</span>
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
  const [q, setQ] = React.useState("");
  const tags = ["水彩", "剪纸", "侧光", "冷色", "留白"];
  const snapshot = JSON.stringify({ q, open, list });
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
        主题{" "}
        <input
          value={q}
          placeholder="山谷"
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(false);
          }}
        />
      </label>
      <div className="row">
        {tags.map((t, i) => (
          <button
            type="button"
            key={t}
            aria-pressed={list.includes(i)}
            disabled={!list.includes(i) && list.length >= 3}
            onClick={() => {
              setOpen(false);
              setList(
                list.includes(i) ? list.filter((v) => v !== i) : [...list, i],
              );
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setOpen(true)}>
        生成描述
      </button>
      <output>
        {open
          ? [q || "山谷", ...list.map((i) => tags[i])].join(" · ")
          : list.length + "/3"}
      </output>
    </>
  );
}
