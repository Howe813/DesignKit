import * as React from "react";
const styles = `
.refx-stage-funnel{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-stage-funnel *{box-sizing:border-box}
.refx-stage-funnel .row,.refx-stage-funnel footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-stage-funnel button,.refx-stage-funnel input,.refx-stage-funnel select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-stage-funnel button{cursor:pointer;transition:transform .18s}
.refx-stage-funnel button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-stage-funnel button:enabled:active{transform:scale(.96)}
.refx-stage-funnel button[aria-pressed=true],.refx-stage-funnel button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-stage-funnel button:disabled{opacity:.55;cursor:default}
.refx-stage-funnel :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-stage-funnel .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-stage-funnel strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-stage-funnel output{font-weight:600}
.refx-stage-funnel footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-stage-funnel .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-stage-funnel .pop{animation:refx-stage-funnel-pop .38s ease-out}
@keyframes refx-stage-funnel-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-stage-funnel *{transition:none!important;animation:none!important}}
`;
export function StageFunnel({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-stage-funnel" aria-label="转化漏斗">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 点选查看阶段收口</span>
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
  const a = [0, 27, 43][n];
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
      <div className="well">
        <div
          style={{
            background: "var(--accent)",
            width: "90%",
            height: 84,
            transition: "clip-path .4s",
            clipPath:
              "polygon(0 0,100% " + a + "%,100% " + (100 - a) + "%,0 100%)",
          }}
        />
        <strong>{100 - 2 * a}%</strong>
      </div>
      <div className="row">
        {["访问", "收藏", "成交"].map((label, i) => (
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
    </>
  );
}
