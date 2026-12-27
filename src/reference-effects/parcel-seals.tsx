import * as React from "react";
const styles = `
.refx-parcel-seals{font:var(--dk-size-14,14px)/1.55 var(--dk-font,system-ui);color:var(--dk-text,#152341);max-width:560px;min-width:0;width:100%;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--accent:var(--dk-action,#354dd7);--paper:var(--dk-surface,white);--wash:var(--dk-subtle,#f4f6fb);font-variant-numeric:tabular-nums}
.refx-parcel-seals *{box-sizing:border-box}
.refx-parcel-seals .row,.refx-parcel-seals footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.refx-parcel-seals button,.refx-parcel-seals input,.refx-parcel-seals select{font:inherit;color:inherit;border:1px solid var(--dk-outline,#78839a);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-height:var(--dk-control,44px);min-width:44px;max-width:100%;padding:6px 12px;accent-color:var(--accent)}
.refx-parcel-seals button{cursor:pointer;transition:transform .18s}
.refx-parcel-seals button:enabled:hover{box-shadow:inset 0 0 0 2px var(--accent)}
.refx-parcel-seals button:enabled:active{transform:scale(.96)}
.refx-parcel-seals button[aria-pressed=true],.refx-parcel-seals button[aria-expanded=true]{background:var(--accent);color:var(--dk-on-action,white)}
.refx-parcel-seals button:disabled{opacity:.55;cursor:default}
.refx-parcel-seals :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.refx-parcel-seals .well{border-radius:var(--dk-radius,10px);background:var(--wash);min-height:150px;display:grid;align-content:center;justify-items:center;gap:12px;padding:16px;position:relative}
.refx-parcel-seals strong{font-size:var(--dk-size-25,25px);line-height:1.25}
.refx-parcel-seals output{font-weight:600}
.refx-parcel-seals footer{border-top:1px solid var(--dk-border,#dce1ee);padding-top:8px;justify-content:space-between;color:var(--dk-text-secondary,#505c73)}
.refx-parcel-seals .art{background:linear-gradient(145deg,#173d62 30%,#2b8787 31% 50%,#ecbf73 51% 65%,#ab5637 66%);width:160px;max-width:100%;height:104px;border-radius:10px;transition:all .4s}
.refx-parcel-seals .pop{animation:refx-parcel-seals-pop .38s ease-out}
@keyframes refx-parcel-seals-pop{from{opacity:.2;transform:translateY(8px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.refx-parcel-seals *{transition:none!important;animation:none!important}}
`;
export function ParcelSeals({
  onChange,
}: { onChange?: (value: string) => void } = {}) {
  const [version, reset] = React.useState(0);
  return (
    <section className="refx-parcel-seals" aria-label="分段拆封">
      <style>{styles}</style>
      <Panel key={version} notify={onChange} />
      <footer>
        <span>本地样例 · 逐条揭封与弹出</span>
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
  const [n, setN] = React.useState(0);

  const snapshot = JSON.stringify({ n });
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
            background: "#b5783f",
            width: 164,
            padding: 14,
            borderRadius: 6,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                background: "#f3deb0",
                height: 18,
                margin: 5,
                transformOrigin: "left",
                transform: "scaleX(" + (n > i ? 0 : 1) + ")",
                transition: "transform .32s",
              }}
            />
          ))}
        </div>
        {n > 0 && (
          <strong key={n} className="pop">
            已取出 {n} 枚
          </strong>
        )}
      </div>
      <button type="button" onClick={() => setN((n + 1) % 4)}>
        {n === 3 ? "重新封装" : "揭开第 " + (n + 1) + " 条"}
      </button>
    </>
  );
}
