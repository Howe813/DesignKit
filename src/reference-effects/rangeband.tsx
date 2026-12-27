// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-rangeband{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-rangeband *{box-sizing:border-box}
.rfx-rangeband :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-rangeband button{min-width:44px;cursor:pointer}
.rfx-rangeband button:disabled{opacity:.6;cursor:not-allowed}
.rfx-rangeband button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-rangeband button:enabled:active{transform:translateY(1px)}
.rfx-rangeband button[aria-pressed=true],.rfx-rangeband button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-rangeband :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-rangeband .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-rangeband small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-rangeband strong{font-size:var(--dk-size-20,20px)}
.rfx-rangeband .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-rangeband :is(fieldset,div,label,details){min-width:0}
.rfx-rangeband :is(textarea,select){max-width:100%;display:block}
.rfx-rangeband :is(input,textarea){accent-color:var(--ink)}
.rfx-rangeband :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-rangeband label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-rangeband .grow{flex:1;min-width:0}
.rfx-rangeband :is(input[type=range],textarea){width:100%;padding:0}
.rfx-rangeband output{color:var(--dk-text-secondary,#505c73)}
.rfx-rangeband dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-rangeband dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-rangeband :is(button,summary){touch-action:manipulation}
.rfx-rangeband summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-rangeband *{animation:none!important;transition:none!important}}
.rfx-rangeband .track{height:10px;border-radius:6px;background:var(--paper);border:1px solid var(--edge)}
.rfx-rangeband .track div{background:var(--ink);height:100%}
.rfx-rangeband input[type=number]{width:92px}
.rfx-rangeband input[type=range]{margin:0}`;
export function RangeBand() {
  const [low, L] = React.useState(200),
    [high, H] = React.useState(750),
    [dual, D] = React.useState(true),
    [unit, U] = React.useState("CNY");
  const fmt = (n: number) =>
    n.toLocaleString("zh-CN", {
      style: "currency",
      currency: unit,
      maximumFractionDigits: 0,
    });
  function field(
    title: string,
    x: number,
    min: number,
    max: number,
    set: (v: number) => void,
  ) {
    const update = (v: number) => {
      if (Number.isFinite(v)) set(Math.max(min, Math.min(max, Math.round(v))));
    };
    return (
      <div>
        <div className="tools">
          <b className="grow">{title}</b>
          <button
            type="button"
            aria-label={title + "减少"}
            disabled={x <= min}
            onClick={() => update(x - 1)}
          >
            −
          </button>
          <input
            type="number"
            aria-label={title + "金额"}
            min={min}
            max={max}
            key={x}
            defaultValue={x}
            onBlur={(e) => {
              if (e.target.value === "") e.target.value = String(x);
              update(e.target.valueAsNumber);
              e.target.value = String(
                Math.min(
                  max,
                  Math.max(min, Math.round(e.target.valueAsNumber)),
                ),
              );
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
          />
          <button
            type="button"
            aria-label={title + "增加"}
            disabled={x >= max}
            onClick={() => update(x + 1)}
          >
            ＋
          </button>
        </div>
        <input
          type="range"
          aria-label={title}
          aria-valuetext={fmt(x)}
          min={0}
          max={1000}
          value={x}
          onChange={(e) => update(e.target.valueAsNumber)}
        />
      </div>
    );
  }
  return (
    <section className="rfx-rangeband" aria-label="预算筛选">
      <style>{styles}</style>
      <div className="tools">
        <label>
          <input
            type="checkbox"
            checked={dual}
            onChange={(e) => {
              D(e.target.checked);
              if (e.target.checked && low > high) L(high);
            }}
          />
          区间模式
        </label>
        <select
          aria-label="币种（不换算）"
          value={unit}
          onChange={(e) => U(e.target.value)}
        >
          <option>CNY</option>
          <option>USD</option>
        </select>
      </div>
      <output>
        <strong>
          {dual ? fmt(low) + " – " : "不超过 "}
          {fmt(high)}
        </strong>
      </output>
      <div className="sheet">
        <div className="track" aria-hidden="true">
          <div
            style={{
              marginLeft: (dual ? low : 0) / 10 + "%",
              width: (high - (dual ? low : 0)) / 10 + "%",
            }}
          />
        </div>
        {dual && field("下限", low, 0, high, L)}
        {field("上限", high, dual ? low : 0, 1000, H)}
      </div>
      <small>范围 0–1,000 · 手输后回车或离开确认，币种仅切换格式。</small>
    </section>
  );
}
