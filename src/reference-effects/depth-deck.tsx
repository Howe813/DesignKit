import * as React from "react";
const styles = `
.refx-depth-deck{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-depth-deck *{box-sizing:border-box}
.refx-depth-deck .row,.refx-depth-deck footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-depth-deck button,.refx-depth-deck input,.refx-depth-deck select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-depth-deck button{cursor:pointer;transition:transform .18s}
.refx-depth-deck button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-depth-deck button:enabled:active{transform:scale(.96)}
.refx-depth-deck button[aria-pressed=true],.refx-depth-deck button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-depth-deck button:disabled{opacity:.55;cursor:default}
.refx-depth-deck :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-depth-deck .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-depth-deck strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-depth-deck output{font-weight:600}
.refx-depth-deck footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-depth-deck .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-depth-deck .pop{animation:refx-depth-deck-pop .38s ease-out}
@keyframes refx-depth-deck-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-depth-deck *{transition:none!important;animation:none!important}}
`;
export function DepthDeck({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-depth-deck" aria-label="纵深画廊">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 滚轮穿行与放大</span>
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
  const [open, setOpen] = React.useState(false);
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n, open });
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
        <div
          style={{
            perspective: 500,
            display: "grid",
            height: open ? 192 : 140,
            placeItems: "center",
          }}
          onWheel={(e) => setN((v) => (v + (e.deltaY > 0 ? 1 : 4)) % 5)}
        >
          {[2, 1, 0].map((i) => (
            <button
              type="button"
              key={i}
              disabled={!!i}
              tabIndex={i ? -1 : 0}
              aria-hidden={i ? true : undefined}
              aria-label="放大或收起"
              className="art"
              style={{
                gridArea: "1 / 1",
                filter: "hue-rotate(" + ((n + i) % 5) * 66 + "deg)",
                transform:
                  "translateY(" +
                  -22 * i +
                  "px) translateZ(" +
                  -i * 84 +
                  "px) scale(" +
                  (open && !i ? 1.36 : 1) +
                  ")",
                pointerEvents: i ? "none" : "auto",
              }}
              onClick={() => setOpen(!open)}
            />
          ))}
        </div>
        <button type="button" onClick={() => setN((n + 1) % 5)}>
          下一件 · {n + 1}/5
        </button>
      </div>
    </>
  );
}
