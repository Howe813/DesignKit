import * as React from "react";
const styles = `.rfx-month{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-month *{box-sizing:border-box}
.rfx-month :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-month button{cursor:pointer}
.rfx-month button:disabled{opacity:.6;cursor:not-allowed}
.rfx-month button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-month button:enabled:active{transform:translateY(1px)}
.rfx-month button[aria-pressed=true],.rfx-month button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-month :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-month .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-month small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-month strong{font-size:var(--dk-size-20,20px)}
.rfx-month .days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center;gap:4px 0}
.rfx-month .days button{display:grid;justify-items:center;padding:3px 0;background:var(--wash);border:1px solid var(--paper)}
.rfx-month .days button[aria-pressed=true]{background:var(--ink)}
.rfx-month .days svg{width:28px;height:28px}
.rfx-month .tools b{flex:1;text-align:center}
.rfx-month input{flex:1}
.rfx-month .days button[data-event=true]{text-decoration:underline 2px;text-underline-offset:2px}`;
export function ActivityMonth() {
  const [date, pick] = React.useState(new Date(2028, 1, 15)),
    [events, save] = React.useState<Record<string, string>>({
      "2028-2-15": "步行训练",
    }),
    [text, edit] = React.useState("");
  const year = date.getFullYear(),
    m = date.getMonth(),
    day = date.getDate(),
    key = year + "-" + (m + 1) + "-" + day;
  const count = new Date(year, m + 1, 0).getDate(),
    first = (new Date(year, m, 1).getDay() + 6) % 7;
  const read = (d: number) =>
    [17, 23, 41].map((a, i) => (((year + 31 * m + d) * a + i * 7) % 86) + 15);
  const steps = (d: number) => read(d)[0] * 100;
  const moving = React.useRef(false);
  const draft = events[key] || "";
  function turn(offset: number) {
    pick(
      new Date(
        year,
        m + offset,
        Math.min(day, new Date(year, m + offset + 1, 0).getDate()),
      ),
    );
  }
  return (
    <section className="rfx-month" aria-label="活动月历">
      <style>{styles}</style>
      <div className="tools">
        <button type="button" onClick={() => turn(-1)}>
          上月
        </button>
        <b>
          {year} 年 {m + 1} 月
        </b>
        <button type="button" onClick={() => turn(1)}>
          下月
        </button>
      </div>
      <div>
        <strong>
          {Array.from({ length: count }, (_, i) => steps(i + 1))
            .reduce((a, b) => a + b)
            .toLocaleString("zh-CN")}{" "}
          步
        </strong>
        {" · "}全月合计 · 模拟数据
      </div>
      <div className="days">
        {Array.from("一二三四五六日", (w) => (
          <span key={w}>{w}</span>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const d = i + 1,
            event = events[year + "-" + (m + 1) + "-" + d];
          return (
            <button
              type="button"
              key={d}
              ref={(b) => {
                if (b && moving.current && day === d) {
                  moving.current = false;
                  b.focus();
                }
              }}
              style={{ gridColumnStart: d === 1 ? first + 1 : undefined }}
              aria-label={d + "日 " + steps(d) + "步 " + (event || "无日程")}
              data-event={!!event}
              aria-pressed={day === d}
              tabIndex={day === d ? 0 : -1}
              onClick={() => pick(new Date(year, m, d))}
              onKeyDown={(e) => {
                const delta: Record<string, number> = {
                  ArrowRight: 1,
                  ArrowLeft: -1,
                  ArrowDown: 7,
                  ArrowUp: -7,
                };
                if (!delta[e.key]) return;
                e.preventDefault();
                moving.current = true;
                pick(new Date(year, m, d + delta[e.key]));
              }}
            >
              {d}
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" fill="#122039" />
                {read(d).map((v, j) => (
                  <circle
                    key={j}
                    cx="16"
                    cy="16"
                    r={13 - 4 * j}
                    pathLength="100"
                    strokeDasharray={v + " 100"}
                    transform="rotate(-90 16 16)"
                    fill="none"
                    stroke={["#72dcff", "#ffbf69", "#a4f1b1"][j]}
                    strokeWidth="3"
                  />
                ))}
              </svg>
            </button>
          );
        })}
      </div>
      <output>
        {m + 1} 月 {day} 日 · 外到内　{steps(day)} 步 / 锻炼 {read(day)[1]} 分 /
        站立 {Math.ceil(read(day)[2] * 0.12)} 小时
        <br />
        日程（日期下划线） · {draft || "无"}
      </output>
      <div className="tools">
        <input
          aria-label="日程名称"
          maxLength={64}
          placeholder="输入一条日程"
          value={text}
          onChange={(e) => edit(e.target.value)}
        />
        <button
          type="button"
          disabled={!text.trim()}
          className="primary"
          onClick={() => {
            save({ ...events, [key]: text.trim() });
            edit("");
          }}
        >
          {draft ? "替换" : "添加"}
        </button>
        <button
          type="button"
          disabled={!draft}
          onClick={() => save({ ...events, [key]: "" })}
        >
          移除
        </button>
      </div>
      <small>每日本地一条，退出后重置。切换日期会保留未提交的输入。</small>
    </section>
  );
}
