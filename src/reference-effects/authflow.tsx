// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-authflow{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-authflow *{box-sizing:border-box}
.rfx-authflow :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-authflow button{min-width:44px;cursor:pointer}
.rfx-authflow button:disabled{opacity:.6;cursor:not-allowed}
.rfx-authflow button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-authflow button:enabled:active{transform:translateY(1px)}
.rfx-authflow button[aria-pressed=true],.rfx-authflow button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-authflow :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-authflow .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-authflow small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-authflow strong{font-size:var(--dk-size-20,20px)}
.rfx-authflow .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-authflow :is(fieldset,div,label,details){min-width:0}
.rfx-authflow :is(textarea,select){max-width:100%;display:block}
.rfx-authflow :is(input,textarea){accent-color:var(--ink)}
.rfx-authflow :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-authflow label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-authflow .grow{flex:1;min-width:0}
.rfx-authflow :is(input[type=range],textarea){width:100%;padding:0}
.rfx-authflow output{color:var(--dk-text-secondary,#505c73)}
.rfx-authflow dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-authflow dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-authflow :is(button,summary){touch-action:manipulation}
.rfx-authflow summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-authflow *{animation:none!important;transition:none!important}}
.rfx-authflow .tools button{flex:auto}
.rfx-authflow input{width:100%;letter-spacing:.05em}`;
export function LocalAccess() {
  const [mode, choose] = React.useState("登录"),
    [step, go] = React.useState("开始"),
    [code, type] = React.useState(""),
    [attempt, change] = React.useState(0),
    [error, warn] = React.useState(""),
    [method, via] = React.useState("演示邮箱");
  const expected = String(320941 + (attempt % 10000));
  function reset(next: string) {
    go(next);
    type("");
    warn("");
  }
  return (
    <section className="rfx-authflow" aria-label="本地验证">
      <style>{styles}</style>
      <small>演示身份 · 不输入真实凭据，不发送邮件或连接账户。</small>
      {step === "开始" ? (
        <>
          <div className="tools">
            {["登录", "注册"].map((x) => (
              <button
                type="button"
                aria-pressed={x === mode}
                key={x}
                onClick={() => choose(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="sheet">
            <strong>{mode === "登录" ? "返回工作区" : "创建示例身份"}</strong>
            <b>demo@example.invalid</b>
            <button
              type="button"
              className="primary"
              onClick={() => {
                via("演示邮箱");
                reset("验证");
              }}
            >
              用邮箱{mode}
            </button>
            <button
              type="button"
              onClick={() => {
                via("团队身份");
                reset("授权");
              }}
            >
              使用团队账户（模拟）
            </button>
            <button
              type="button"
              onClick={() => {
                via("恢复访问");
                reset("验证");
              }}
            >
              恢复访问
            </button>
          </div>
        </>
      ) : step === "验证" ? (
        <div className="sheet">
          <label>
            输入示例码 {expected}
            <input
              value={code}
              inputMode="numeric"
              maxLength={6}
              autoComplete="off"
              onChange={(e) => {
                type(e.target.value.replace(/\D/g, ""));
                warn("");
              }}
            />
          </label>
          <div className="tools">
            <button
              type="button"
              className="primary"
              disabled={code.length !== 6}
              onClick={() =>
                code === expected ? reset("完成") : warn("验证码不匹配，请重试")
              }
            >
              验证
            </button>
            <button
              type="button"
              onClick={() => {
                change(attempt + 1);
                reset("验证");
              }}
            >
              重发示例码
            </button>
          </div>
          <output>{error}</output>
        </div>
      ) : step === "授权" ? (
        <div className="sheet">
          仅允许本次演示读取虚构昵称“访客”
          <button type="button" onClick={() => reset("完成")}>
            模拟同意
          </button>
        </div>
      ) : (
        <output>
          {method} · {method === "恢复访问" ? "恢复" : mode}成功
        </output>
      )}
      {step !== "开始" && (
        <button type="button" onClick={() => reset("开始")}>
          {step === "完成" ? "退出演示" : "返回"}
        </button>
      )}
    </section>
  );
}
