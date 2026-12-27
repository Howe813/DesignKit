import * as React from "react";
const styles = `
.refx-press-vortex{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-press-vortex *{box-sizing:border-box}
.refx-press-vortex .row,.refx-press-vortex footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-press-vortex button,.refx-press-vortex input,.refx-press-vortex select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-press-vortex button{cursor:pointer;transition:transform .18s}
.refx-press-vortex button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-press-vortex button:enabled:active{transform:scale(.96)}
.refx-press-vortex button[aria-pressed=true],.refx-press-vortex button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-press-vortex button:disabled{opacity:.55;cursor:default}
.refx-press-vortex :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-press-vortex .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-press-vortex strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-press-vortex output{font-weight:600}
.refx-press-vortex footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-press-vortex .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-press-vortex .pop{animation:refx-press-vortex-pop .38s ease-out}
@keyframes refx-press-vortex-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-press-vortex *{transition:none!important;animation:none!important}}
`;
export function PressVortex({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-press-vortex" aria-label="按压旋涡">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 按下扭转、松开复原</span>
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
  const [open, setOpen] = React.useState(false);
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
  const snapshot = JSON.stringify({ open, x, y });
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
        <button
          type="button"
          aria-label="按住扭转"
          className="art"
          style={{
            touchAction: "none",
            transition: "transform .6s",
            transform: open ? "rotate(95deg) scale(.8)" : "none",
            transformOrigin: x + "% " + y + "%",
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e);
            setOpen(true);
          }}
          onPointerMove={(e) => {
            if (open) move(e);
          }}
          onLostPointerCapture={() => setOpen(false)}
          onKeyDown={(e) => {
            if (["Enter", " "].includes(e.key)) setOpen(true);
          }}
          onKeyUp={() => setOpen(false)}
          onBlur={() => setOpen(false)}
        />
      </div>
      <label>
        旋转轴{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
    </>
  );
}
