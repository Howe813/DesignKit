import * as React from "react";
const styles = `
.refx-pocket-reel{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-pocket-reel *{box-sizing:border-box}
.refx-pocket-reel .row,.refx-pocket-reel footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-pocket-reel button,.refx-pocket-reel input,.refx-pocket-reel select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-pocket-reel button{cursor:pointer;transition:transform .18s}
.refx-pocket-reel button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-pocket-reel button:enabled:active{transform:scale(.96)}
.refx-pocket-reel button[aria-pressed=true],.refx-pocket-reel button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-pocket-reel button:disabled{opacity:.55;cursor:default}
.refx-pocket-reel :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-pocket-reel .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-pocket-reel strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-pocket-reel output{font-weight:600}
.refx-pocket-reel footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-pocket-reel .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-pocket-reel .pop{animation:refx-pocket-reel-pop .38s ease-out}
@keyframes refx-pocket-reel-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-pocket-reel *{transition:none!important;animation:none!important}}
`;
export function PocketReel({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-pocket-reel" aria-label="折叠放映机">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 播放、暂停、定位与收起</span>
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
  const [x, setX] = React.useState(50);
  const [open, setOpen] = React.useState(false);
  const [m, setM] = React.useState(0);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (!m) return;
    const t = setInterval(() => setX((v) => (v + 1) % 101), 150);
    return () => clearInterval(t);
  }, [m]);
  const snapshot = JSON.stringify({ n, m, open, x });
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
          aria-expanded={!open}
          onClick={() => setOpen(!open)}
        >
          {open ? "展开" : "收起"} · {n + 1} / 3
        </button>
        {!open && (
          <>
            <div
              className="art"
              style={{ filter: "hue-rotate(" + (n * 96 + x) + "deg)" }}
            />
            <label>
              进度{" "}
              <input
                type="range"
                min="0"
                max="100"
                value={x}
                onChange={(e) => setX(+e.target.value)}
              />
            </label>
          </>
        )}
        <div className="row">
          <button type="button" aria-pressed={!!m} onClick={() => setM(1 - m)}>
            {m ? "暂停" : "播放"}
          </button>
          <button
            type="button"
            onClick={() => {
              setN((n + 1) % 3);
              setX(0);
            }}
          >
            下一段
          </button>
        </div>
      </div>
    </>
  );
}
