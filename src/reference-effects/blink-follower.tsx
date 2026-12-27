import * as React from "react";
const styles = `
.refx-blink-follower{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-blink-follower *{box-sizing:border-box}
.refx-blink-follower .row,.refx-blink-follower footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-blink-follower button,.refx-blink-follower input,.refx-blink-follower select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-blink-follower button{cursor:pointer;transition:transform .18s}
.refx-blink-follower button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-blink-follower button:enabled:active{transform:scale(.96)}
.refx-blink-follower button[aria-pressed=true],.refx-blink-follower button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-blink-follower button:disabled{opacity:.55;cursor:default}
.refx-blink-follower :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-blink-follower .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-blink-follower strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-blink-follower output{font-weight:600}
.refx-blink-follower footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-blink-follower .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-blink-follower .pop{animation:refx-blink-follower-pop .38s ease-out}
@keyframes refx-blink-follower-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-blink-follower *{transition:none!important;animation:none!important}}
`;
export function BlinkFollower({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-blink-follower" aria-label="视线追踪">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 移动视线并眨眼</span>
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
  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      setOpen(false);
    }, 210);
    return () => clearTimeout(t);
  }, [open]);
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
          move(e);
        }}
        onPointerMove={move}
      >
        <button
          type="button"
          aria-label="眨眼"
          onClick={() => setOpen(true)}
          style={{ width: 120, height: 120, borderRadius: "50%" }}
        >
          <strong
            style={{
              display: "block",
              transform:
                "translate(" +
                (x - 50) * 0.45 +
                "px," +
                (y - 50) * 0.45 +
                "px) scaleY(" +
                (open ? 0.08 : 1) +
                ")",
              transition: "transform .12s",
            }}
          >
            ●　●
          </strong>
        </button>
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
