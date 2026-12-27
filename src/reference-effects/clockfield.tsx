// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-clockfield{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-clockfield *{box-sizing:border-box}
.rfx-clockfield :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-clockfield button{min-width:44px;cursor:pointer}
.rfx-clockfield button:disabled{opacity:.6;cursor:not-allowed}
.rfx-clockfield button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-clockfield button:enabled:active{transform:translateY(1px)}
.rfx-clockfield button[aria-pressed=true],.rfx-clockfield button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-clockfield :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-clockfield .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-clockfield small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-clockfield strong{font-size:var(--dk-size-20,20px)}
.rfx-clockfield .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-clockfield :is(fieldset,div,label,details){min-width:0}
.rfx-clockfield :is(textarea,select){max-width:100%;display:block}
.rfx-clockfield :is(input,textarea){accent-color:var(--ink)}
.rfx-clockfield :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-clockfield label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-clockfield .grow{flex:1;min-width:0}
.rfx-clockfield :is(input[type=range],textarea){width:100%;padding:0}
.rfx-clockfield output{color:var(--dk-text-secondary,#505c73)}
.rfx-clockfield dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-clockfield dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-clockfield :is(button,summary){touch-action:manipulation}
.rfx-clockfield summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-clockfield *{animation:none!important;transition:none!important}}
.rfx-clockfield fieldset{border:1px solid var(--edge);border-radius:8px;margin:0;padding:10px}
.rfx-clockfield fieldset input{width:100%}`;
export function ScheduleFields() {
  const [day, date] = React.useState("2028-02-29"),
    [time, set] = React.useState(780),
    [duration, change] = React.useState(45),
    [half, useHalf] = React.useState(false);
  const hour = Math.floor(time / 60),
    minute = time % 60,
    pad = (n: number) => String(n).padStart(2, "0");
  function format(value: number) {
    const h = Math.floor(value / 60) % 24;
    return (
      (value >= 1440 ? "次日 " : "") +
      (half ? (h >= 12 ? "下午 " : "上午 ") : "") +
      pad(half ? h % 12 || 12 : h) +
      ":" +
      pad(value % 60)
    );
  }
  return (
    <section className="rfx-clockfield" aria-label="日期时间">
      <style>{styles}</style>
      <fieldset>
        <legend>本地日期</legend>
        <input
          type="date"
          aria-label="日期"
          value={day}
          onChange={(e) => date(e.target.value)}
        />
      </fieldset>
      <label>
        <input
          type="checkbox"
          checked={half}
          onChange={(e) => useHalf(e.target.checked)}
        />
        12 小时制
      </label>
      <div className="tools">
        <label>
          时
          <select
            value={half ? hour % 12 || 12 : hour}
            onChange={(e) =>
              set(
                (half
                  ? (+e.target.value % 12) + (hour >= 12 ? 12 : 0)
                  : +e.target.value) *
                  60 +
                  minute,
              )
            }
          >
            {Array.from(
              { length: half ? 12 : 24 },
              (_, i) => i + (half ? 1 : 0),
            ).map((x) => (
              <option value={x} key={x}>
                {pad(x)}
              </option>
            ))}
          </select>
        </label>
        <label>
          分
          <select
            value={minute}
            onChange={(e) => set(hour * 60 + +e.target.value)}
          >
            {Array.from({ length: 60 }, (_, i) => (
              <option value={i} key={i}>
                {pad(i)}
              </option>
            ))}
          </select>
        </label>
        {half && (
          <button type="button" onClick={() => set((time + 720) % 1440)}>
            {hour >= 12 ? "下午" : "上午"}
          </button>
        )}
      </div>
      <div className="tools">
        <label>
          时长
          <select value={duration} onChange={(e) => change(+e.target.value)}>
            {[15, 30, 45, 60, 90].map((n) => (
              <option value={n} key={n}>
                {n} 分钟
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => set(1410)}>
          试用跨日
        </button>
      </div>
      <output>
        {day
          ? day + " · " + format(time) + " 至 " + format(time + duration)
          : "请补全日期"}
      </output>
    </section>
  );
}
