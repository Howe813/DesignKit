import * as React from "react";
const styles = `
.refx-five-minute-clock{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-five-minute-clock *{box-sizing:border-box}
.refx-five-minute-clock .row,.refx-five-minute-clock footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-five-minute-clock button,.refx-five-minute-clock input,.refx-five-minute-clock select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-five-minute-clock button{cursor:pointer;transition:transform .18s}
.refx-five-minute-clock button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-five-minute-clock button:enabled:active{transform:scale(.96)}
.refx-five-minute-clock button[aria-pressed=true],.refx-five-minute-clock button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-five-minute-clock button:disabled{opacity:.55;cursor:default}
.refx-five-minute-clock :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-five-minute-clock .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-five-minute-clock strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-five-minute-clock output{font-weight:600}
.refx-five-minute-clock footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-five-minute-clock .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-five-minute-clock .pop{animation:refx-five-minute-clock-pop .38s ease-out}
@keyframes refx-five-minute-clock-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-five-minute-clock *{transition:none!important;animation:none!important}}
`;
export function FiveMinuteClock({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-five-minute-clock" aria-label="五分钟时钟">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 按住连续调时</span>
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
  const t = (((540 + n * 5) % 1440) + 1440) % 1440;
  React.useEffect(() => {
    if (!m) return;
    const id = setInterval(() => setN((v) => v + m), 240);
    return () => clearInterval(id);
  }, [m]);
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
      <div className="well">
        <strong>
          {String(Math.floor(t / 60)).padStart(2, "0")}:
          {String(t % 60).padStart(2, "0")}
        </strong>
        <div className="row">
          {[1, -1].map((k) => (
            <button
              type="button"
              key={k}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setM(k);
              }}
              onLostPointerCapture={() => setM(0)}
              onClick={() => setN((v) => v + k)}
            >
              {k > 0 ? "+5" : "−5"} 分
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
