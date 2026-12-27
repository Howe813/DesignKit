import * as React from "react";
const styles = `
.refx-route-board{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-route-board *{box-sizing:border-box}
.refx-route-board .row,.refx-route-board footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-route-board button,.refx-route-board input,.refx-route-board select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-route-board button{cursor:pointer;transition:transform .18s}
.refx-route-board button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-route-board button:enabled:active{transform:scale(.96)}
.refx-route-board button[aria-pressed=true],.refx-route-board button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-route-board button:disabled{opacity:.55;cursor:default}
.refx-route-board :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-route-board .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-route-board strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-route-board output{font-weight:600}
.refx-route-board footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-route-board .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-route-board .pop{animation:refx-route-board-pop .38s ease-out}
@keyframes refx-route-board-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-route-board *{transition:none!important;animation:none!important}}
`;
export function RouteBoard({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-route-board" aria-label="路线与站点">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换路线、停靠点与折叠</span>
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
  const [m, setM] = React.useState(0);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, m, open });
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
        {["步行", "骑车", "公交"].map((label, i) => (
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
        {!open && (
          <svg viewBox="0 0 240 92" width="100%" style={{ maxWidth: 320 }}>
            <polyline
              points={"10,80 120," + (20 + n * 25) + " 225,14"}
              stroke="var(--accent)"
              strokeWidth="4"
              fill="none"
            />
            <circle
              cx={[10, 120, 225][m]}
              cy={[80, 20 + n * 25, 14][m]}
              r="8"
              fill="#c1642b"
            />
          </svg>
        )}
        <output>
          {["45 分", "18 分", "22 分"][n]} ·{" "}
          {["车站广场", ["公园", "绿道", "换乘站"][n], "展馆"][m]}
        </output>
      </div>
      <div className="row">
        {["起点", "中途", "终点"].map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={m === i}
            onClick={() => setM(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
        {open ? "展开路线" : "折叠路线"}
      </button>
    </>
  );
}
