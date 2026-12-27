import * as React from "react";
const styles = `
.refx-merge-orbs{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-merge-orbs *{box-sizing:border-box}
.refx-merge-orbs .row,.refx-merge-orbs footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-merge-orbs button,.refx-merge-orbs input,.refx-merge-orbs select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-merge-orbs button{cursor:pointer;transition:transform .18s}
.refx-merge-orbs button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-merge-orbs button:enabled:active{transform:scale(.96)}
.refx-merge-orbs button[aria-pressed=true],.refx-merge-orbs button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-merge-orbs button:disabled{opacity:.55;cursor:default}
.refx-merge-orbs :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-merge-orbs .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-merge-orbs strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-merge-orbs output{font-weight:600}
.refx-merge-orbs footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-merge-orbs .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-merge-orbs .pop{animation:refx-merge-orbs-pop .38s ease-out}
@keyframes refx-merge-orbs-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-merge-orbs *{transition:none!important;animation:none!important}}
`;
export function MergeOrbs({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-merge-orbs" aria-label="融合色团">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 合拢、拉开与配色</span>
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
            filter: "contrast(2)",
            display: "flex",
            background: "var(--wash)",
          }}
        >
          {[1, -1].map((k) => (
            <i
              key={k}
              style={{
                background: "hsl(" + (n * 70 + 170 + k * 32) + " 72% 45%)",
                width: 78,
                height: 78,
                borderRadius: "50%",
                filter: "blur(7px)",
                transition: "transform .26s",
                transform:
                  "translate(" + k * (82 - x) + "px," + k * (y - 50) + "px)",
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
      <div className="row">
        <button
          type="button"
          onClick={() => {
            setX(42);
            setY(50);
          }}
        >
          合拢
        </button>
        <button type="button" onClick={() => setX(96)}>
          分开
        </button>
        <button type="button" onClick={() => setN(n + 1)}>
          换色
        </button>
      </div>
    </>
  );
}
