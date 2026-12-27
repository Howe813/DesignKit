import * as React from "react";

const styles = `.rfx-composer{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-composer *{box-sizing:border-box}
.rfx-composer button,.rfx-composer input,.rfx-composer select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-composer button{cursor:pointer;min-width:44px}
.rfx-composer button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-composer button:disabled{opacity:.55;cursor:not-allowed}
.rfx-composer button[aria-pressed=true],.rfx-composer button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-composer :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-composer .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-composer small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-composer .entry{display:grid;padding:3px;isolation:isolate;position:relative;overflow:hidden;border-radius:10px}
.rfx-composer .entry[data-busy=true]::before{content:'';position:absolute;inset:-700px;z-index:-1;background:conic-gradient(transparent,var(--ink),transparent 47%,#f79b5e,transparent);animation:rfx-run 1.6s linear infinite}
.rfx-composer .entry:focus-within{outline:2px solid var(--ink)}
.rfx-composer i{width:6px;height:7px;background:var(--ink);border-radius:4px;animation:rfx-sound .62s ease-in-out alternate infinite}
.rfx-composer path{stroke-dasharray:16 7;animation:rfx-dash 1.4s infinite linear}
@keyframes rfx-run{to{transform:rotate(360deg)}}
@keyframes rfx-dash{to{stroke-dashoffset:-46}}
@keyframes rfx-sound{to{transform:scaleY(.22);opacity:.4}}
@media(prefers-reduced-motion:reduce){.rfx-composer *,.rfx-composer *::before,.rfx-composer *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function ComposerPulse({
  placeholder = "输入演示内容",
  onAction,
}: { placeholder?: string; onAction?: (text: string) => void } = {}) {
  const [mode, set] = React.useState("待输入"),
    [value, type] = React.useState("");
  const busy = mode === "思考中";
  return (
    <section className="rfx-composer">
      <style>{styles}</style>
      <div className="row">
        <b>本地演示</b>
        <output>{mode}</output>
        {busy && (
          <>
            <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
              <path
                d="M16 2Q16 16 30 16Q16 16 16 30Q16 16 2 16Q16 16 16 2Z"
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
              />
            </svg>
            {[0, 1, 2].map((i) => (
              <i key={i} style={{ animationDelay: i * 0.14 + "s" }} />
            ))}
          </>
        )}
      </div>
      <div className="entry" data-busy={busy}>
        <input
          value={value}
          disabled={busy}
          aria-label="演示输入"
          placeholder={placeholder}
          onChange={(e) => {
            type(e.target.value);
            set(e.target.value ? "编辑中" : "待输入");
          }}
        />
      </div>
      <div className="row">
        <button
          type="button"
          className="primary"
          disabled={busy || !value.trim()}
          onClick={() => {
            set("思考中");
            onAction?.(value);
          }}
        >
          开始处理
        </button>
        <button type="button" disabled={busy} onClick={() => set("模拟语音")}>
          模拟语音
        </button>
        <button
          type="button"
          disabled={!busy && mode !== "模拟语音"}
          onClick={() => set("已取消")}
        >
          取消
        </button>
      </div>
      {mode === "模拟语音" && (
        <div className="row" style={{ height: 42 }}>
          {Array.from({ length: 15 }, (_, i) => (
            <i
              key={i}
              style={{ height: 32, animationDelay: -i * 0.31 + "s" }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
