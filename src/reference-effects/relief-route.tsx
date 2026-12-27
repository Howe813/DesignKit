import * as React from "react";
const styles = `
.refx-relief-route{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-relief-route *{box-sizing:border-box}
.refx-relief-route .row,.refx-relief-route footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-relief-route button,.refx-relief-route input,.refx-relief-route select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-relief-route button{cursor:pointer;transition:transform .18s}
.refx-relief-route button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-relief-route button:enabled:active{transform:scale(.96)}
.refx-relief-route button[aria-pressed=true],.refx-relief-route button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-relief-route button:disabled{opacity:.55;cursor:default}
.refx-relief-route :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-relief-route .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-relief-route strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-relief-route output{font-weight:600}
.refx-relief-route footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-relief-route .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-relief-route .pop{animation:refx-relief-route-pop .38s ease-out}
@keyframes refx-relief-route-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-relief-route *{transition:none!important;animation:none!important}}
`;
export function ReliefRoute({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-relief-route" aria-label="路线投影">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 切换平面、高程与球面</span>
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
  const [y, setY] = React.useState(50);
  const [x, setX] = React.useState(50);
  const [n, setN] = React.useState(0);
  const move = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setX(
      Math.max(
        0,
        Math.min(100, Math.round((100 * (e.clientX - r.left)) / r.width)),
      ),
    );
    setY(
      Math.max(
        0,
        Math.min(100, Math.round((100 * (e.clientY - r.top)) / r.height)),
      ),
    );
  };
  const snapshot = JSON.stringify({ n, x, y });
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
        {["平面", "高程", "球面"].map((label, i) => (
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
      <div
        className="well"
        style={{ overflow: "hidden", touchAction: "none", height: 210 }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e);
        }}
        onPointerMove={move}
      >
        <svg
          viewBox="0 0 180 160"
          width="176"
          style={{
            transition: "transform .3s",
            transform:
              "perspective(420px) rotateY(" +
              (x - 50) * 2 +
              "deg) rotateX(" +
              (50 - y + (n === 1 ? 35 : 0)) +
              "deg)",
          }}
        >
          {n === 2 &&
            [10, 38, 72].map((v) => (
              <ellipse
                key={v}
                cx="90"
                cy="80"
                ry="72"
                rx={v}
                stroke="currentColor"
                fill="none"
              />
            ))}
          {n === 1 && (
            <polygon
              points="25,126 70,36 105,85 146,47 146,133 25,133"
              fill="var(--accent)"
              opacity=".24"
            />
          )}
          <polyline
            points={
              n === 1
                ? "25,126 70,36 105,85 146,47"
                : "25,98 70,62 105,85 146,47"
            }
            strokeWidth="5"
            stroke="var(--accent)"
            fill="none"
          />
        </svg>
      </div>
      <label>
        横向{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <label>
        纵向{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={y}
          onChange={(e) => setY(+e.target.value)}
        />
      </label>
    </>
  );
}
