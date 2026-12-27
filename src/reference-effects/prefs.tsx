// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-prefs{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-prefs *{box-sizing:border-box}
.rfx-prefs :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-prefs button{min-width:44px;cursor:pointer}
.rfx-prefs button:disabled{opacity:.6;cursor:not-allowed}
.rfx-prefs button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-prefs button:enabled:active{transform:translateY(1px)}
.rfx-prefs button[aria-pressed=true],.rfx-prefs button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-prefs :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-prefs .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-prefs small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-prefs strong{font-size:var(--dk-size-20,20px)}
.rfx-prefs .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-prefs :is(fieldset,div,label,details){min-width:0}
.rfx-prefs :is(textarea,select){max-width:100%;display:block}
.rfx-prefs :is(input,textarea){accent-color:var(--ink)}
.rfx-prefs :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-prefs label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-prefs .grow{flex:1;min-width:0}
.rfx-prefs :is(input[type=range],textarea){width:100%;padding:0}
.rfx-prefs output{color:var(--dk-text-secondary,#505c73)}
.rfx-prefs dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-prefs dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-prefs :is(button,summary){touch-action:manipulation}
.rfx-prefs summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-prefs *{animation:none!important;transition:none!important}}
.rfx-prefs dialog{width:400px}
.rfx-prefs dialog[data-edge]:not([data-edge=居中]){margin:0;position:fixed;border-radius:0}
.rfx-prefs dialog:is([data-edge=左],[data-edge=右]){height:100dvh;max-height:100dvh;inset:0 auto 0 0;--entry:translateX(-100%)}
.rfx-prefs dialog[data-edge=右]{inset:0 0 0 auto;--entry:translateX(100%)}
.rfx-prefs dialog:is([data-edge=上],[data-edge=下]){width:100%;max-width:none;inset:0 0 auto;--entry:translateY(-100%)}
.rfx-prefs dialog[data-edge=下]{inset:auto 0 0;--entry:translateY(100%)}
.rfx-prefs dialog[open]{animation:dkPrefsIn var(--dk-duration,220ms) ease-out}
@keyframes dkPrefsIn{from{opacity:0;transform:var(--entry,scale(.97))}}
.rfx-prefs .pane{display:grid;gap:12px;max-width:520px;margin:auto}
.rfx-prefs fieldset{border:1px solid var(--edge);border-radius:8px}`;
export function PreferencesPanel() {
  const dialog = React.useRef<HTMLDialogElement>(null),
    group = React.useId();
  const [edge, place] = React.useState("右"),
    [page, go] = React.useState("显示"),
    [saved, commit] = React.useState({
      density: "标准",
      notify: true,
      icons: true,
    }),
    [draft, set] = React.useState(saved);
  return (
    <section className="rfx-prefs" aria-label="本地偏好设置">
      <style>{styles}</style>
      <div className="tools">
        <label>
          打开位置
          <select value={edge} onChange={(e) => place(e.target.value)}>
            {["居中", "左", "右", "上", "下"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="primary"
          onClick={() => {
            set(saved);
            go("显示");
            dialog.current?.showModal();
          }}
        >
          打开设置
        </button>
      </div>
      <div
        className="sheet"
        style={{ padding: saved.density === "标准" ? 20 : 8 }}
      >
        <b>
          {saved.icons ? "▤ " : ""}项目列表 · {saved.density}
        </b>
        <output>本地通知已{saved.notify ? "开启" : "关闭"}</output>
      </div>
      <dialog ref={dialog} aria-label="设置" data-edge={edge}>
        <div className="pane">
          <strong>工作区设置</strong>
          <div className="tools">
            {["显示", "消息"].map((x) => (
              <button
                type="button"
                key={x}
                aria-pressed={x === page}
                onClick={() => go(x)}
              >
                {x}
              </button>
            ))}
          </div>
          {page === "显示" ? (
            <>
              <fieldset>
                <legend>列表密度</legend>
                {["标准", "紧凑"].map((density) => (
                  <label key={density}>
                    <input
                      type="radio"
                      name={group}
                      checked={density === draft.density}
                      onChange={() => set({ ...draft, density })}
                    />
                    {density}
                  </label>
                ))}
              </fieldset>
              <label>
                <input
                  type="checkbox"
                  checked={draft.icons}
                  onChange={(e) => set({ ...draft, icons: e.target.checked })}
                />
                显示图标
              </label>
            </>
          ) : (
            <label>
              <input
                type="checkbox"
                role="switch"
                checked={draft.notify}
                onChange={(e) => set({ ...draft, notify: e.target.checked })}
              />
              接收本地通知
            </label>
          )}
          <div className="tools">
            <button type="button" onClick={() => dialog.current?.close()}>
              取消
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => {
                commit(draft);
                dialog.current?.close();
              }}
            >
              应用
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
