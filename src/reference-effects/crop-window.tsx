import * as React from "react";
const styles = `
.refx-crop-window{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-crop-window *{box-sizing:border-box}
.refx-crop-window .row,.refx-crop-window footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-crop-window button,.refx-crop-window input,.refx-crop-window select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-crop-window button{cursor:pointer;transition:transform .18s}
.refx-crop-window button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-crop-window button:enabled:active{transform:scale(.96)}
.refx-crop-window button[aria-pressed=true],.refx-crop-window button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-crop-window button:disabled{opacity:.55;cursor:default}
.refx-crop-window :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-crop-window .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-crop-window strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-crop-window output{font-weight:600}
.refx-crop-window footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-crop-window .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-crop-window .pop{animation:refx-crop-window-pop .38s ease-out}
@keyframes refx-crop-window-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-crop-window *{transition:none!important;animation:none!important}}
`;
export function CropWindow({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-crop-window" aria-label="裁切构图">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 调整比例、缩放与位置</span>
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
  const [m, setM] = React.useState(0);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, m, x, y });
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
        {["正方形", "竖幅", "宽幅"].map((label, i) => (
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
      <div className="well">
        <div
          style={{
            width: 160,
            aspectRatio: ["1", "4/5", "16/9"][n],
            overflow: "hidden",
            outline: "2px solid var(--accent)",
          }}
        >
          <div
            className="art"
            style={{
              width: "100%",
              height: "100%",
              transform:
                "scale(" +
                (1.2 + m / 100) +
                ") translate(" +
                (x - 50) / 6 +
                "%," +
                (y - 50) / 6 +
                "%)",
            }}
          />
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
      <label>
        缩放{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={m}
          onChange={(e) => setM(+e.target.value)}
        />
      </label>
    </>
  );
}
