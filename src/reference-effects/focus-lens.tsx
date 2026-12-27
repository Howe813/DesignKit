import * as React from "react";
const styles = `
.refx-focus-lens{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-focus-lens *{box-sizing:border-box}
.refx-focus-lens .row,.refx-focus-lens footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-focus-lens button,.refx-focus-lens input,.refx-focus-lens select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-focus-lens button{cursor:pointer;transition:transform .18s}
.refx-focus-lens button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-focus-lens button:enabled:active{transform:scale(.96)}
.refx-focus-lens button[aria-pressed=true],.refx-focus-lens button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-focus-lens button:disabled{opacity:.55;cursor:default}
.refx-focus-lens :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-focus-lens .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-focus-lens strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-focus-lens output{font-weight:600}
.refx-focus-lens footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-focus-lens .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-focus-lens .pop{animation:refx-focus-lens-pop .38s ease-out}
@keyframes refx-focus-lens-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-focus-lens *{transition:none!important;animation:none!important}}
`;
export function FocusLens({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-focus-lens" aria-label="随动透镜">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 移动与锁定局部放大</span>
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
    if (open) return;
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
          className="art"
          style={{ width: "100%", height: 180, filter: "blur(3px)" }}
        />
        <div
          style={{
            position: "absolute",
            width: 100,
            height: 100,
            left: x + "%",
            top: y + "%",
            transform: "translate(-50%,-50%)",
            borderRadius: "50%",
            border: "3px solid white",
            background:
              "linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%)",
            backgroundSize: "440px 320px",
            backgroundPosition: x + "% " + y + "%",
          }}
        />
      </div>
      <label>
        横向{" "}
        <input
          disabled={open}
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
          disabled={open}
          type="range"
          min="0"
          max="100"
          value={y}
          onChange={(e) => setY(+e.target.value)}
        />
      </label>
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
        {open ? "解锁" : "锁定"}
      </button>
    </>
  );
}
