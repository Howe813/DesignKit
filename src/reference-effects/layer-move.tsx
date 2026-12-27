import * as React from "react";
const styles = `
.refx-layer-move{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-layer-move *{box-sizing:border-box}
.refx-layer-move .row,.refx-layer-move footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-layer-move button,.refx-layer-move input,.refx-layer-move select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-layer-move button{cursor:pointer;transition:transform .18s}
.refx-layer-move button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-layer-move button:enabled:active{transform:scale(.96)}
.refx-layer-move button[aria-pressed=true],.refx-layer-move button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-layer-move button:disabled{opacity:.55;cursor:default}
.refx-layer-move :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-layer-move .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-layer-move strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-layer-move output{font-weight:600}
.refx-layer-move footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-layer-move .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-layer-move .pop{animation:refx-layer-move-pop .38s ease-out}
@keyframes refx-layer-move-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-layer-move *{transition:none!important;animation:none!important}}
`;
export function LayerMove({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-layer-move" aria-label="分层画布">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 拖动图层与独立显隐</span>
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
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, open, x, y });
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
        <div style={{ width: 200, height: 136, position: "relative" }}>
          {!open && (
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 48,
                background: "#e48671",
                position: "absolute",
                top: 20,
                left: 15,
              }}
            />
          )}
          {!n && (
            <div
              className="art"
              onPointerDown={(e) =>
                e.currentTarget.setPointerCapture(e.pointerId)
              }
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                let r = e.currentTarget.parentElement!.getBoundingClientRect();
                setX(Math.min(100, Math.max(0, e.clientX - r.left - 50)));
                setY(
                  Math.min(
                    100,
                    Math.max(0, ((e.clientY - r.top - 36) * 100) / 64),
                  ),
                );
              }}
              style={{
                width: 100,
                height: 72,
                touchAction: "none",
                position: "absolute",
                top: y * 0.64,
                left: x,
              }}
            />
          )}
        </div>
      </div>
      <label>
        水平{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => setX(+e.target.value)}
        />
      </label>
      <label>
        垂直{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={y}
          onChange={(e) => setY(+e.target.value)}
        />
      </label>
      <div className="row">
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen(!open)}
        >
          隐藏圆形
        </button>
        <button type="button" aria-pressed={!!n} onClick={() => setN(1 - n)}>
          隐藏图案
        </button>
      </div>
    </>
  );
}
