import * as React from "react";
const styles = `
.refx-candle-window{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-candle-window *{box-sizing:border-box}
.refx-candle-window .row,.refx-candle-window footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-candle-window button,.refx-candle-window input,.refx-candle-window select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-candle-window button{cursor:pointer;transition:transform .18s}
.refx-candle-window button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-candle-window button:enabled:active{transform:scale(.96)}
.refx-candle-window button[aria-pressed=true],.refx-candle-window button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-candle-window button:disabled{opacity:.55;cursor:default}
.refx-candle-window :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-candle-window .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-candle-window strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-candle-window output{font-weight:600}
.refx-candle-window footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-candle-window .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-candle-window .pop{animation:refx-candle-window-pop .38s ease-out}
@keyframes refx-candle-window-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-candle-window *{transition:none!important;animation:none!important}}
`;
export function CandleWindow({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-candle-window" aria-label="蜡烛图探针">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换周期并检查开高低收</span>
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
  const [m, setM] = React.useState(0);
  const [n, setN] = React.useState(0);
  const bars = n
      ? [
          [36, 58],
          [58, 45],
          [45, 67],
          [67, 80],
        ]
      : [
          [33, 44],
          [44, 25],
          [25, 47],
          [47, 60],
        ],
    [o, c] = bars[m];
  const snapshot = JSON.stringify({ n, m });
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
        {["日内", "一周"].map((label, i) => (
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
        <div className="row">
          {bars.map(([o, c], i) => (
            <button
              type="button"
              key={i}
              aria-label={"第 " + (i + 1) + " 段"}
              aria-pressed={m === i}
              onClick={() => setM(i)}
              style={{ position: "relative", height: 104 }}
            >
              <i
                style={{
                  position: "absolute",
                  bottom: Math.min(o, c) - 10,
                  left: "48%",
                  height: Math.abs(o - c) + 20,
                  borderLeft: "2px solid",
                }}
              />
              <i
                style={{
                  position: "absolute",
                  bottom: Math.min(o, c),
                  left: 12,
                  width: 18,
                  height: Math.abs(o - c),
                  background: o < c ? "#099f78" : "#db6044",
                }}
              />
            </button>
          ))}
        </div>
        <output>
          开 {o}　高 {Math.max(o, c) + 10}　低 {Math.min(o, c) - 10}　收 {c}
        </output>
      </div>
    </>
  );
}
