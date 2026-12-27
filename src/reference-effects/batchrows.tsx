// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-batchrows{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-batchrows *{box-sizing:border-box}
.rfx-batchrows :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-batchrows button{min-width:44px;cursor:pointer}
.rfx-batchrows button:disabled{opacity:.6;cursor:not-allowed}
.rfx-batchrows button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-batchrows button:enabled:active{transform:translateY(1px)}
.rfx-batchrows button[aria-pressed=true],.rfx-batchrows button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-batchrows :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-batchrows .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-batchrows small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-batchrows strong{font-size:var(--dk-size-20,20px)}
.rfx-batchrows .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-batchrows :is(fieldset,div,label,details){min-width:0}
.rfx-batchrows :is(textarea,select){max-width:100%;display:block}
.rfx-batchrows :is(input,textarea){accent-color:var(--ink)}
.rfx-batchrows :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-batchrows label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-batchrows .grow{flex:1;min-width:0}
.rfx-batchrows :is(input[type=range],textarea){width:100%;padding:0}
.rfx-batchrows output{color:var(--dk-text-secondary,#505c73)}
.rfx-batchrows dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-batchrows dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-batchrows :is(button,summary){touch-action:manipulation}
.rfx-batchrows summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-batchrows *{animation:none!important;transition:none!important}}
.rfx-batchrows table{width:100%;border-collapse:collapse;text-align:start}
.rfx-batchrows :is(td,th){text-align:start;border-bottom:1px solid var(--edge);padding:3px}
.rfx-batchrows tr[data-selected=true]{background:var(--wash)}
.rfx-batchrows :is(td,th):last-child{text-align:end}
.rfx-batchrows .tools input{width:74px}
.rfx-batchrows label{cursor:pointer}`;
export function BatchRows() {
  const [page, go] = React.useState(0),
    [chosen, choose] = React.useState<number[]>([]),
    [from, start] = React.useState(1),
    [to, end] = React.useState(6);
  const visible = Array.from({ length: 4 }, (_, i) => page * 4 + i + 1),
    some = visible.some((i) => chosen.includes(i)),
    all = visible.every((i) => chosen.includes(i));
  const value = (i: number) => 100 + i * 17;
  return (
    <section className="rfx-batchrows" aria-label="区间选单">
      <style>{styles}</style>
      <div className="tools">
        <label>
          从
          <select value={from} onChange={(e) => start(+e.target.value)}>
            {Array.from({ length: 20 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
        <label>
          至
          <select value={to} onChange={(e) => end(+e.target.value)}>
            {Array.from({ length: 20 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() =>
            choose([
              ...new Set([
                ...chosen,
                ...Array.from(
                  { length: Math.abs(to - from) + 1 },
                  (_, j) => j + Math.min(from, to),
                ),
              ]),
            ])
          }
        >
          加入范围
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>
              <label>
                <input
                  type="checkbox"
                  ref={(el) => {
                    if (el) el.indeterminate = some && !all;
                  }}
                  checked={all}
                  onChange={() =>
                    choose(
                      all
                        ? chosen.filter((i) => !visible.includes(i))
                        : [...new Set([...chosen, ...visible])],
                    )
                  }
                />
                本页
              </label>
            </th>
            <th>单号</th>
            <th>金额（元）</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((i) => (
            <tr key={i} data-selected={chosen.includes(i)}>
              <td>
                <label>
                  <input
                    aria-label={"选择第" + i + "行"}
                    type="checkbox"
                    checked={chosen.includes(i)}
                    onChange={() =>
                      choose(
                        chosen.includes(i)
                          ? chosen.filter((x) => x !== i)
                          : [...chosen, i],
                      )
                    }
                  />
                  {i}
                </label>
              </td>
              <td>R-{100 + i}</td>
              <td>{value(i)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="tools">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={page === n - 1}
            onClick={() => go(n - 1)}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => choose([])}
          disabled={!chosen.length}
        >
          清空
        </button>
      </div>
      <output>
        模拟订单 · 已选 {chosen.length} 笔，共{" "}
        {chosen.reduce((a, i) => a + value(i), 0)} 元
      </output>
    </section>
  );
}
