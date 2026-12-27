// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-quota{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-quota *{box-sizing:border-box}
.rfx-quota :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-quota button{min-width:44px;cursor:pointer}
.rfx-quota button:disabled{opacity:.6;cursor:not-allowed}
.rfx-quota button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-quota button:enabled:active{transform:translateY(1px)}
.rfx-quota button[aria-pressed=true],.rfx-quota button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-quota :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-quota .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-quota small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-quota strong{font-size:var(--dk-size-20,20px)}
.rfx-quota .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-quota :is(fieldset,div,label,details){min-width:0}
.rfx-quota :is(textarea,select){max-width:100%;display:block}
.rfx-quota :is(input,textarea){accent-color:var(--ink)}
.rfx-quota :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-quota label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-quota .grow{flex:1;min-width:0}
.rfx-quota :is(input[type=range],textarea){width:100%;padding:0}
.rfx-quota output{color:var(--dk-text-secondary,#505c73)}
.rfx-quota dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-quota dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-quota :is(button,summary){touch-action:manipulation}
.rfx-quota summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-quota *{animation:none!important;transition:none!important}}
.rfx-quota .segments{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px}
.rfx-quota .segments i{display:block;height:34px;border-radius:3px;background:var(--paper);border:1px solid var(--edge)}
.rfx-quota .segments i[data-fill=true]{background:var(--ink)}
.rfx-quota .segments i[data-hot=true]{outline:2px solid var(--dk-focus,#354dd7);outline-offset:1px}
.rfx-quota .chip{border:1px solid currentColor;border-radius:18px;padding:3px 9px}
.rfx-quota .chip[data-high=true]{background:var(--dk-error,#b22739);color:var(--dk-surface,#fff)}
.rfx-quota button{min-width:44px}`;
export function UsageMeter() {
  const [tab, go] = React.useState(0),
    [values, set] = React.useState([40, 80, 60]),
    [hover, probe] = React.useState(0);
  const id = React.useId(),
    units = ["存储", "流量", "请求"],
    value = values[tab];
  function nav(i: number) {
    go(i);
    probe(0);
    document.getElementById(id + i)?.focus();
  }
  return (
    <section className="rfx-quota" aria-label="配额刻度">
      <style>{styles}</style>
      <div className="tools" role="tablist" aria-label="指标">
        {units.map((u, i) => (
          <button
            type="button"
            key={u}
            role="tab"
            id={id + i}
            aria-selected={tab === i}
            aria-controls={id + "panel"}
            tabIndex={tab === i ? 0 : -1}
            style={tab === i ? { borderBottom: "3px solid var(--ink)" } : {}}
            onClick={() => nav(i)}
            onKeyDown={(e) => {
              const next: Record<string, number> = {
                ArrowLeft: (i + 2) % 3,
                ArrowRight: (i + 1) % 3,
                Home: 0,
                End: 2,
              };
              if (Object.prototype.hasOwnProperty.call(next, e.key)) {
                e.preventDefault();
                nav(next[e.key]);
              }
            }}
          >
            {u}
          </button>
        ))}
      </div>
      <div
        id={id + "panel"}
        role="tabpanel"
        aria-labelledby={id + tab}
        className="sheet"
      >
        <div className="tools">
          <strong>
            {units[tab]}已用 {value}%
          </strong>
          <span className="chip" data-high={value >= 80}>
            {value >= 80 ? "接近上限" : "正常"}
          </span>
        </div>
        <div
          className="segments"
          role="meter"
          aria-label={units[tab]}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          onPointerLeave={() => probe(0)}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <i
              key={i}
              data-fill={value > 10 * i}
              data-hot={hover === i + 1}
              onPointerEnter={() => probe(i + 1)}
            />
          ))}
        </div>
        <output>
          {hover
            ? "探查区间 " + (hover - 1) * 10 + "–" + hover * 10 + "%"
            : "剩余 " + (100 - value) + "% · 80% 起预警"}
        </output>
        <label>
          调整用量（模拟）
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={value}
            onChange={(e) =>
              set(
                values.map((v, i) => (i === tab ? e.target.valueAsNumber : v)),
              )
            }
          />
        </label>
      </div>
    </section>
  );
}
