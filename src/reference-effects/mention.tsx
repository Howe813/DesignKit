// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-mention{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-mention *{box-sizing:border-box}
.rfx-mention :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-mention button{min-width:44px;cursor:pointer}
.rfx-mention button:disabled{opacity:.6;cursor:not-allowed}
.rfx-mention button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-mention button:enabled:active{transform:translateY(1px)}
.rfx-mention button[aria-pressed=true],.rfx-mention button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-mention :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-mention .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-mention small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-mention strong{font-size:var(--dk-size-20,20px)}
.rfx-mention .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-mention :is(fieldset,div,label,details){min-width:0}
.rfx-mention :is(textarea,select){max-width:100%;display:block}
.rfx-mention :is(input,textarea){accent-color:var(--ink)}
.rfx-mention :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-mention label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-mention .grow{flex:1;min-width:0}
.rfx-mention :is(input[type=range],textarea){width:100%;padding:0}
.rfx-mention output{color:var(--dk-text-secondary,#505c73)}
.rfx-mention dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-mention dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-mention :is(button,summary){touch-action:manipulation}
.rfx-mention summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-mention *{animation:none!important;transition:none!important}}
.rfx-mention .list{max-height:200px;overflow:auto;display:grid;gap:4px}
.rfx-mention [role=option]{text-align:start}
.rfx-mention [role=option][data-hot=true]{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-mention textarea{padding:10px;resize:vertical}`;
export function MentionField() {
  const pool = ["@林清", "@陈夏", "@月报.csv", "/总结", "/比较", "/校对"];
  const [tags, update] = React.useState<string[]>([]),
    [history, push] = React.useState<string[][]>([]),
    [q, search] = React.useState(""),
    [n, move] = React.useState(0),
    [open, show] = React.useState(false),
    [note, write] = React.useState("");
  const input = React.useRef<HTMLInputElement>(null),
    id = React.useId();
  const choices = pool.filter((x) => x.includes(q) && !tags.includes(x)),
    idx = Math.min(n, choices.length - 1);
  function change(next: string[]) {
    push([...history.slice(-19), tags]);
    update(next);
    search("");
    move(0);
    show(false);
    input.current?.focus();
  }
  function undo() {
    if (history.length) {
      update(history[history.length - 1]);
      push(history.slice(0, -1));
      show(false);
      input.current?.focus();
    }
  }
  return (
    <section className="rfx-mention" aria-label="本地命令">
      <style>{styles}</style>
      <div className="tools">
        {tags.map((t) => (
          <button
            type="button"
            key={t}
            aria-label={"移除" + t}
            onClick={() => change(tags.filter((x) => x !== t))}
          >
            {t} ×
          </button>
        ))}
        <button type="button" disabled={!history.length} onClick={undo}>
          撤销
        </button>
      </div>
      <div className="tools">
        <input
          className="grow"
          role="combobox"
          ref={input}
          aria-label="添加引用"
          aria-expanded={open}
          aria-controls={id}
          aria-autocomplete="list"
          aria-activedescendant={open && idx >= 0 ? id + idx : undefined}
          placeholder="@ 成员、文件或 / 命令"
          value={q}
          onClick={() => show(true)}
          onBlur={() => show(false)}
          onChange={(e) => {
            search(e.target.value);
            move(0);
            show(true);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape") {
              show(false);
              return;
            }
            if (e.key === "Backspace" && !q && tags.length) {
              e.preventDefault();
              change(tags.slice(0, -1));
              return;
            }
            if ((e.ctrlKey || e.metaKey) && e.key === "z" && !q) {
              e.preventDefault();
              undo();
              return;
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (open && choices.length) {
                const k =
                  (idx + (e.key === "ArrowDown" ? 1 : -1) + choices.length) %
                  choices.length;
                move(k);
                document
                  .getElementById(id + k)
                  ?.scrollIntoView({ block: "nearest" });
              }
              show(true);
            }
            if (e.key === "Enter") {
              e.preventDefault();
              if (open && idx >= 0) change([...tags, choices[idx]]);
              else show(true);
            }
          }}
        />
        <button
          type="button"
          onClick={() => {
            input.current?.focus();
            show(true);
          }}
        >
          候选
        </button>
      </div>
      <div
        id={id}
        className="list"
        role="listbox"
        aria-label="可用引用"
        style={{ display: open ? "grid" : "none" }}
      >
        {choices.map((t, i) => (
          <button
            type="button"
            key={t}
            id={id + i}
            role="option"
            aria-selected={idx === i}
            data-hot={idx === i}
            tabIndex={-1}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => change([...tags, t])}
          >
            {t}
          </button>
        ))}
      </div>
      {open && !choices.length && <output>无可添加的匹配项</output>}
      <label>
        备注 · {note.length}/120
        <textarea
          maxLength={120}
          value={note}
          rows={2}
          onChange={(e) => {
            write(e.target.value);
            e.currentTarget.style.height = "auto";
            e.currentTarget.style.height =
              e.currentTarget.scrollHeight + 4 + "px";
          }}
        />
      </label>
      <output>本地预览 · {[...tags, note].join(" ") || "尚未输入"}</output>
    </section>
  );
}
