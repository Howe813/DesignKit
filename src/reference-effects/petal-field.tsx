import * as React from "react";
const styles = `
.refx-petal-field{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-petal-field *{box-sizing:border-box}
.refx-petal-field .row,.refx-petal-field footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-petal-field button,.refx-petal-field input,.refx-petal-field select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-petal-field button{cursor:pointer;transition:transform .18s}
.refx-petal-field button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-petal-field button:enabled:active{transform:scale(.96)}
.refx-petal-field button[aria-pressed=true],.refx-petal-field button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-petal-field button:disabled{opacity:.55;cursor:default}
.refx-petal-field :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-petal-field .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-petal-field strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-petal-field output{font-weight:600}
.refx-petal-field footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-petal-field .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-petal-field .pop{animation:refx-petal-field-pop .38s ease-out}
@keyframes refx-petal-field-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-petal-field *{transition:none!important;animation:none!important}}
`;
export function PetalField({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-petal-field" aria-label="花瓣感应">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 靠近开合、横向转动</span>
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
        onPointerLeave={() => setY(100)}
      >
        <div
          style={{
            transform: "rotate(" + (x - 50) + "deg)",
            transition: "transform .25s",
          }}
        >
          {Array.from({ length: 9 }, (_, i) => (
            <i
              key={i}
              style={{
                display: "block",
                position: "absolute",
                width: 22,
                height: 54,
                left: -11,
                top: -54,
                background: "hsl(" + (15 + i * 4) + " 85% 56%)",
                borderRadius: "80% 20%",
                transformOrigin: "bottom",
                transition: "transform .28s",
                transform:
                  "rotate(" +
                  (i - 4) * (5 + (100 - y) * 0.36) +
                  "deg) translateY(-8px)",
              }}
            />
          ))}
        </div>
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
