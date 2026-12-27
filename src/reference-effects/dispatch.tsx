// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-dispatch{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-dispatch *{box-sizing:border-box}
.rfx-dispatch :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-dispatch button{min-width:44px;cursor:pointer}
.rfx-dispatch button:disabled{opacity:.6;cursor:not-allowed}
.rfx-dispatch button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-dispatch button:enabled:active{transform:translateY(1px)}
.rfx-dispatch button[aria-pressed=true],.rfx-dispatch button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-dispatch :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-dispatch .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-dispatch small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-dispatch strong{font-size:var(--dk-size-20,20px)}
.rfx-dispatch .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-dispatch :is(fieldset,div,label,details){min-width:0}
.rfx-dispatch :is(textarea,select){max-width:100%;display:block}
.rfx-dispatch :is(input,textarea){accent-color:var(--ink)}
.rfx-dispatch :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-dispatch label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-dispatch .grow{flex:1 1 136px;min-width:0}.rfx-dispatch .sheet .tools{padding-block:4px;border-top:1px solid var(--dk-border,#ccd4e3)}
.rfx-dispatch :is(input[type=range],textarea){width:100%;padding:0}
.rfx-dispatch output{color:var(--dk-text-secondary,#505c73)}
.rfx-dispatch dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-dispatch dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-dispatch :is(button,summary){touch-action:manipulation}
.rfx-dispatch summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-dispatch *{animation:none!important;transition:none!important}}
.rfx-dispatch .badge{border-radius:12px;background:var(--ink);color:var(--dk-on-action,#fff);padding:2px 9px}
.rfx-dispatch .avatar{display:grid;place-items:center;background:var(--paper);width:36px;height:36px;border-radius:50%;border:1px solid var(--edge)}
.rfx-dispatch h3{margin:0;font-size:inherit}`;
export function DispatchInbox() {
  const items = [
    ["今天", "林", "提及你 · 复核月报"],
    ["今天", "陈", "邀请加入设计组"],
    ["昨天", "方", "归档已完成"],
  ];
  const [read, set] = React.useState([false, false, true]),
    [mode, choose] = React.useState(0),
    [join, accept] = React.useState(false),
    [show, showBanner] = React.useState(true);
  const count = read.filter((x) => !x).length,
    visible = (i: number) =>
      mode === 0 || (mode === 1 && !read[i]) || (mode === 2 && i === 0);
  return (
    <section className="rfx-dispatch" aria-label="分组通知">
      <style>{styles}</style>
      {show && (
        <div className="tools">
          <span className="grow">本地示例 · 新增提及筛选</span>
          <button type="button" onClick={() => choose(2)}>
            查看提及
          </button>
          <button type="button" onClick={() => showBanner(false)}>
            关闭公告
          </button>
        </div>
      )}
      <div className="tools">
        <strong>通知</strong>
        <span className="badge">{count} 未读</span>
        <button
          type="button"
          disabled={!count}
          onClick={() => set(read.map(() => true))}
        >
          全部已读
        </button>
      </div>
      <div className="tools">
        {["全部", "未读", "提及"].map((t, i) => (
          <button
            type="button"
            key={t}
            aria-pressed={i === mode}
            onClick={() => choose(i)}
          >
            {t}
          </button>
        ))}
      </div>
      {["今天", "昨天"].map(
        (label) =>
          items.some(([d], i) => d === label && visible(i)) && (
            <div className="sheet" key={label}>
              <h3>{label}</h3>
              {items.map(
                ([d, who, msg], i) =>
                  d === label &&
                  visible(i) && (
                    <div key={msg} className="tools">
                      <span className="avatar">{who}</span>
                      <span className="grow">
                        {i === 1 && join ? "已加入设计组" : msg}
                      </span>
                      {i === 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            accept(!join);
                            set(read.map((x, j) => j === i || x));
                          }}
                        >
                          {join ? "撤销加入" : "接受"}
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={msg + (read[i] ? "标未读" : "标已读")}
                        onClick={() =>
                          set(read.map((x, j) => (i === j ? !x : x)))
                        }
                      >
                        {read[i] ? "标未读" : "标已读"}
                      </button>
                    </div>
                  ),
              )}
            </div>
          ),
      )}
      <output>
        {!count && mode === 1
          ? "没有未读通知"
          : join
            ? "已加入本地示例组，可撤销"
            : "仅影响当前演示"}
      </output>
    </section>
  );
}
