import * as React from "react";
const styles = `
.refx-reflect-disc{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-reflect-disc *{box-sizing:border-box}
.refx-reflect-disc .row,.refx-reflect-disc footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-reflect-disc button,.refx-reflect-disc input,.refx-reflect-disc select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-reflect-disc button{cursor:pointer;transition:transform .18s}
.refx-reflect-disc button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-reflect-disc button:enabled:active{transform:scale(.96)}
.refx-reflect-disc button[aria-pressed=true],.refx-reflect-disc button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-reflect-disc button:disabled{opacity:.55;cursor:default}
.refx-reflect-disc :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-reflect-disc .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-reflect-disc strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-reflect-disc output{font-weight:600}
.refx-reflect-disc footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-reflect-disc .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-reflect-disc .pop{animation:refx-reflect-disc-pop .38s ease-out}
@keyframes refx-reflect-disc-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-reflect-disc *{transition:none!important;animation:none!important}}
`;
export function ReflectDisc({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-reflect-disc" aria-label="刻纹反光">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 控制入射点与反射方向</span>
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
  const snapshot = JSON.stringify({ x, y });
  const prev = React.useRef(snapshot);
  React.useEffect(() => {
    if (snapshot !== prev.current) {
      prev.current = snapshot;
      notify?.(snapshot);
    }
  }, [notify, snapshot]);
  return (
    <>
      <div
        className="well"
        style={{ overflow: "hidden", touchAction: "none", height: 210 }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e);
        }}
        onPointerMove={move}
      >
        <div
          style={{
            width: 156,
            height: 156,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at " +
              x +
              "% " +
              y +
              "%,#fff9,transparent 35%),repeating-radial-gradient(#141c30 0 2px,#354866 3px 4px)",
            transform:
              "perspective(440px) rotateX(" +
              (50 - y) * 0.65 +
              "deg) rotateY(" +
              (x - 50) * 0.65 +
              "deg)",
          }}
        />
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
