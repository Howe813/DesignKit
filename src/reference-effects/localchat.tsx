// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-localchat{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-localchat *{box-sizing:border-box}
.rfx-localchat :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-localchat button{min-width:44px;cursor:pointer}
.rfx-localchat button:disabled{opacity:.6;cursor:not-allowed}
.rfx-localchat button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-localchat button:enabled:active{transform:translateY(1px)}
.rfx-localchat button[aria-pressed=true],.rfx-localchat button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-localchat :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-localchat .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-localchat small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-localchat strong{font-size:var(--dk-size-20,20px)}
.rfx-localchat .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-localchat :is(fieldset,div,label,details){min-width:0}
.rfx-localchat :is(textarea,select){max-width:100%;display:block}
.rfx-localchat :is(input,textarea){accent-color:var(--ink)}
.rfx-localchat :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-localchat label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-localchat .grow{flex:1;min-width:0}
.rfx-localchat :is(input[type=range],textarea){width:100%;padding:0}
.rfx-localchat output{color:var(--dk-text-secondary,#505c73)}
.rfx-localchat dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-localchat dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-localchat :is(button,summary){touch-action:manipulation}
.rfx-localchat summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-localchat *{animation:none!important;transition:none!important}}
.rfx-localchat textarea{padding:10px}
.rfx-localchat .history{display:flex;gap:6px;flex-wrap:wrap}
.rfx-localchat .text{white-space:pre-wrap;min-height:76px;border-inline-start:3px solid var(--ink);padding-inline-start:12px}`;
export function LocalChat() {
  type Chat = { q: string; a: string; n: number };
  const [list, update] = React.useState<Chat[]>([]),
    [i, select] = React.useState(-1),
    [text, edit] = React.useState(""),
    [running, run] = React.useState(false),
    [mode, model] = React.useState("提纲");
  const current = list[i];
  React.useEffect(() => {
    if (!running || !current) return;
    if (current.n >= current.a.length) {
      run(false);
      return;
    }
    const timer = window.setTimeout(
      () =>
        update((old) =>
          old.map((v, j) => (i === j ? { ...v, n: v.n + 1 } : v)),
        ),
      65,
    );
    return () => window.clearTimeout(timer);
  }, [current, running, i]);
  function start() {
    const q = text.trim();
    if (!q) return;
    const a =
      mode === "提纲"
        ? "一、确认讨论目标\n二、列出待核资料\n三、记录决定和责任人"
        : "请补充截止日期、目标读者与交付格式。";
    update([{ q, a, n: 0 }, ...list.slice(0, 4)]);
    select(0);
    edit("");
    run(true);
  }
  return (
    <section className="rfx-localchat" aria-label="本地对话">
      <style>{styles}</style>
      <small>固定示例回复，无模型连接。保留最近五条，退出后清空。</small>
      {list.length > 0 && (
        <div className="history">
          {list.map(({ q }, j) => (
            <button
              type="button"
              key={j}
              aria-pressed={i === j}
              disabled={running}
              onClick={() => select(j)}
            >
              {j + 1} · {Array.from(q).slice(0, 8).join("")}
            </button>
          ))}
        </div>
      )}
      {current && (
        <div className="sheet">
          <b>{current.q}</b>
          <div className="text">{current.a.slice(0, current.n)}</div>
          <output>
            {running
              ? "生成中"
              : current.n < current.a.length
                ? "已暂停"
                : "已完成"}
          </output>
          {!running && current.n < current.a.length && (
            <button type="button" onClick={() => run(true)}>
              继续
            </button>
          )}
        </div>
      )}
      <textarea
        aria-label="本地提问"
        rows={2}
        value={text}
        onChange={(e) => edit(e.target.value)}
        placeholder="例如，准备一次月报讨论"
      />
      <div className="tools">
        <select
          aria-label="回复方式"
          value={mode}
          onChange={(e) => model(e.target.value)}
        >
          <option>提纲</option>
          <option>追问</option>
        </select>
        {running ? (
          <button type="button" onClick={() => run(false)}>
            停止
          </button>
        ) : (
          <button
            type="button"
            className="primary"
            disabled={!text.trim()}
            onClick={start}
          >
            生成示例
          </button>
        )}
        <button
          type="button"
          disabled={!list.length}
          onClick={() => {
            run(false);
            update([]);
            select(-1);
          }}
        >
          清空历史
        </button>
      </div>
    </section>
  );
}
