import * as React from "react";
const styles = `
.refx-length-ribbon{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-length-ribbon *{box-sizing:border-box}
.refx-length-ribbon .row,.refx-length-ribbon footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-length-ribbon button,.refx-length-ribbon input,.refx-length-ribbon select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-length-ribbon button{cursor:pointer;transition:transform .18s}
.refx-length-ribbon button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-length-ribbon button:enabled:active{transform:scale(.96)}
.refx-length-ribbon button[aria-pressed=true],.refx-length-ribbon button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-length-ribbon button:disabled{opacity:.55;cursor:default}
.refx-length-ribbon :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-length-ribbon .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-length-ribbon strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-length-ribbon output{font-weight:600}
.refx-length-ribbon footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-length-ribbon .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-length-ribbon .pop{animation:refx-length-ribbon-pop .38s ease-out}
@keyframes refx-length-ribbon-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-length-ribbon *{transition:none!important;animation:none!important}}
`;
export function LengthRibbon({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-length-ribbon" aria-label="口令长度反馈">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 输入与退格改变长度条</span>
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
      <div className="well">
        <div style={{ width: "100%" }}>
          <div
            style={{
              width: 10 + n * 7.5 + "%",
              background: "var(--accent)",
              height: 16,
              borderRadius: 8,
              transition: "width .24s",
            }}
          />
        </div>
        <output>
          {n === 12 ? "长度达标" : "还需 " + (12 - n) + " 个字符"}
        </output>
      </div>
      <label>
        演示口令{" "}
        <input
          type={open ? "text" : "password"}
          autoComplete="off"
          onChange={(e) =>
            setN(Math.min(12, Array.from(e.target.value).length))
          }
        />
      </label>
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
        显示输入
      </button>
    </>
  );
}
