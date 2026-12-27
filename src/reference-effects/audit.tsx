import * as React from "react";

const styles = `.rfx-audit{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-audit *{box-sizing:border-box}
.rfx-audit button,.rfx-audit input,.rfx-audit select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-audit button{cursor:pointer;min-width:44px}
.rfx-audit button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-audit button:disabled{opacity:.55;cursor:not-allowed}
.rfx-audit button[aria-pressed=true],.rfx-audit button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-audit :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-audit .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-audit small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-audit summary,.rfx-audit label{cursor:pointer;display:flex;align-items:center;gap:10px;min-height:44px}
.rfx-audit summary{background:var(--wash);padding:8px 12px;font-weight:600;border-radius:7px}
.rfx-audit summary::before{content:'+'}
.rfx-audit details[open] summary::before{content:'−'}
.rfx-audit details[open] div{animation:rfx-unfurl .2s}
.rfx-audit label input{position:relative;width:22px;accent-color:var(--ink);margin:0 10px}
.rfx-audit label:has(:checked)::after{content:'';border:2px solid var(--ink);width:12px;height:12px;border-radius:50%;opacity:0;animation:rfx-ripple .4s}
@keyframes rfx-ripple{from{opacity:1;transform:scale(.4)}to{opacity:0;transform:scale(2)}}
@keyframes rfx-unfurl{from{opacity:0;transform:translateY(-7px)}}
@media(prefers-reduced-motion:reduce){.rfx-audit *,.rfx-audit *::before,.rfx-audit *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function ReviewChecklist({
  groups = [
    { label: "视觉", items: ["对比度", "字体层级"] },
    { label: "操作", items: ["键盘路径", "触屏目标", "错误恢复"] },
  ],
  initial = [],
  onChange,
}: {
  groups?: readonly { label: string; items: readonly string[] }[];
  initial?: readonly string[];
  onChange?: (ids: string[]) => void;
} = {}) {
  const [done, set] = React.useState(new Set(initial)),
    [pending, filter] = React.useState(false),
    [saved, save] = React.useState(new Set(initial)),
    [status, say] = React.useState("");
  const all = groups.flatMap((g, i) => g.items.map((_, j) => i + "-" + j));
  function update(next: Set<string>) {
    set(next);
    onChange?.([...next]);
    say("");
  }
  return (
    <section className="rfx-audit">
      <style>{styles}</style>
      <div className="row">
        <b>
          已核验 {all.filter((k) => done.has(k)).length} / {all.length}
        </b>
        <button
          type="button"
          aria-pressed={pending}
          onClick={() => filter(!pending)}
        >
          仅待办
        </button>
      </div>
      {groups.map((g, i) => (
        <details key={i} open>
          <summary>
            {g.label} · {g.items.filter((_, j) => done.has(i + "-" + j)).length}
            /{g.items.length}
          </summary>
          <div>
            {g.items.map((item, j) => {
              const key = i + "-" + j,
                ok = done.has(key);
              return pending && ok ? null : (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={ok}
                    onChange={() => {
                      const next = new Set(done);
                      if (ok) next.delete(key);
                      else next.add(key);
                      update(next);
                    }}
                  />
                  {item}
                </label>
              );
            })}
          </div>
        </details>
      ))}
      <div className="row">
        <button
          type="button"
          onClick={() => {
            save(new Set(done));
            say("已暂存，离开此示例后失效");
          }}
        >
          暂存
        </button>
        <button
          type="button"
          onClick={() => {
            update(new Set(saved));
            say("已恢复");
          }}
        >
          恢复
        </button>
        <output>{status}</output>
      </div>
    </section>
  );
}
