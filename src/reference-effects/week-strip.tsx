import * as React from "react";
const styles = `
.refx-week-strip{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-week-strip *{box-sizing:border-box}
.refx-week-strip .row,.refx-week-strip footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-week-strip button,.refx-week-strip input,.refx-week-strip select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-week-strip button{cursor:pointer;transition:transform .18s}
.refx-week-strip button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-week-strip button:enabled:active{transform:scale(.96)}
.refx-week-strip button[aria-pressed=true],.refx-week-strip button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-week-strip button:disabled{opacity:.55;cursor:default}
.refx-week-strip :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-week-strip .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-week-strip strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-week-strip output{font-weight:600}
.refx-week-strip footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-week-strip .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-week-strip .pop{animation:refx-week-strip-pop .38s ease-out}
@keyframes refx-week-strip-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-week-strip *{transition:none!important;animation:none!important}}
`;
export function WeekStrip({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-week-strip" aria-label="跨月周计划">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 翻周与逐日选取</span>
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
  const date = (i: number) => new Date(2026, 11, 28 + i);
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
      <div className="row">
        <button type="button" onClick={() => setN(n - 7)}>
          前一周
        </button>
        <button type="button" onClick={() => setN(n + 7)}>
          后一周
        </button>
      </div>
      <div
        className="row"
        style={{ gap: 4 }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setN(n + 1);
          if (e.key === "ArrowLeft") setN(n - 1);
        }}
      >
        {Array.from({ length: 7 }, (_, i) => {
          const d = 7 * Math.floor(n / 7) + i;
          return (
            <button
              type="button"
              key={i}
              style={{ padding: 0 }}
              aria-pressed={n === d}
              onClick={() => setN(d)}
            >
              {date(d).getDate()}
            </button>
          );
        })}
      </div>
      <output>{date(n).toLocaleDateString("zh-CN")}</output>
    </>
  );
}
