// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-controlset{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-controlset *{box-sizing:border-box}
.rfx-controlset :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-controlset button{min-width:44px;cursor:pointer}
.rfx-controlset button:disabled{opacity:.6;cursor:not-allowed}
.rfx-controlset button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-controlset button:enabled:active{transform:translateY(1px)}
.rfx-controlset button[aria-pressed=true],.rfx-controlset button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-controlset :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-controlset .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-controlset small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-controlset strong{font-size:var(--dk-size-20,20px)}
.rfx-controlset .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-controlset :is(fieldset,div,label,details){min-width:0}
.rfx-controlset :is(textarea,select){max-width:100%;display:block}
.rfx-controlset :is(input,textarea){accent-color:var(--ink)}
.rfx-controlset :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-controlset label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-controlset .grow{flex:1;min-width:0}
.rfx-controlset :is(input[type=range],textarea){width:100%;padding:0}
.rfx-controlset output{color:var(--dk-text-secondary,#505c73)}
.rfx-controlset dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-controlset dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-controlset :is(button,summary){touch-action:manipulation}
.rfx-controlset summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-controlset *{animation:none!important;transition:none!important}}
.rfx-controlset .group{display:flex;flex-wrap:wrap}
.rfx-controlset .group button{border-radius:0;margin-inline-end:-1px}
.rfx-controlset .group button:first-child{border-radius:8px 0 0 8px}
.rfx-controlset .group button:last-child{border-radius:0 8px 8px 0}
.rfx-controlset .link{border:none;color:var(--ink);text-decoration:underline}
.rfx-controlset .rule{display:flex;align-items:center;gap:12px}
.rfx-controlset .rule::before,.rfx-controlset .rule::after{content:'';flex:1;border-top:var(--edge) solid 1px}
.rfx-controlset .rule[data-kind=双线]::before,.rfx-controlset .rule[data-kind=双线]::after{border-top:4px double var(--edge)}
.rfx-controlset .rule[data-kind=底色]{background:var(--wash);padding:8px}
.rfx-controlset details{border:1px solid var(--edge);border-radius:8px;padding:4px 10px}
.rfx-controlset .danger{color:var(--dk-error,#b22739);border-color:currentColor}`;
export function ControlSet() {
  const [rule, choose] = React.useState("单线"),
    [stage, set] = React.useState("待复核"),
    [open, show] = React.useState(false);
  return (
    <section className="rfx-controlset" aria-label="报告操作">
      <style>{styles}</style>
      <div className="group" role="group" aria-label="分隔线">
        {["单线", "双线", "底色"].map((x) => (
          <button
            type="button"
            key={x}
            aria-pressed={rule === x}
            onClick={() => choose(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="rule" data-kind={rule}>
        归档前检查
      </div>
      <div className="tools">
        <strong className="grow">月报 · {stage}</strong>
        <button type="button" className="link" onClick={() => show(!open)}>
          {open ? "收起说明" : "查看说明"}
        </button>
      </div>
      <details open={open} onToggle={(e) => show(e.currentTarget.open)}>
        <summary>检查内容</summary>
        <p>确认本地示例报告的月份与单位，再完成复核。可撤销。</p>
      </details>
      <div className="tools">
        <button
          type="button"
          className="primary"
          disabled={stage === "已核对"}
          onClick={() => set("已核对")}
        >
          ✓ 完成复核
        </button>
        <button
          type="button"
          className="danger"
          disabled={stage === "待复核"}
          onClick={() => set("待复核")}
        >
          撤销复核
        </button>
      </div>
    </section>
  );
}
