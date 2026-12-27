// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-typeproof{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-typeproof *{box-sizing:border-box}
.rfx-typeproof :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-typeproof button{min-width:44px;cursor:pointer}
.rfx-typeproof button:disabled{opacity:.6;cursor:not-allowed}
.rfx-typeproof button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-typeproof button:enabled:active{transform:translateY(1px)}
.rfx-typeproof button[aria-pressed=true],.rfx-typeproof button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-typeproof :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-typeproof .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-typeproof small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-typeproof strong{font-size:var(--dk-size-20,20px)}
.rfx-typeproof .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-typeproof :is(fieldset,div,label,details){min-width:0}
.rfx-typeproof :is(textarea,select){max-width:100%;display:block}
.rfx-typeproof :is(input,textarea){accent-color:var(--ink)}
.rfx-typeproof :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-typeproof label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-typeproof .grow{flex:1;min-width:0}
.rfx-typeproof :is(input[type=range],textarea){width:100%;padding:0}
.rfx-typeproof output{color:var(--dk-text-secondary,#505c73)}
.rfx-typeproof dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-typeproof dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-typeproof :is(button,summary){touch-action:manipulation}
.rfx-typeproof summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-typeproof *{animation:none!important;transition:none!important}}
.rfx-typeproof .sample{padding:20px;background:var(--wash);border-inline-start:6px solid var(--tint)}
.rfx-typeproof input[type=color]{width:66px;padding:3px}
.rfx-typeproof .sample b{display:block;line-height:1.3}
.rfx-typeproof .fill{background:var(--tint);height:20px;border-radius:4px}
.rfx-typeproof .tools label{flex:1 1 110px}`;
export function TypeProof() {
  const [size, resize] = React.useState(25),
    [weight, bold] = React.useState(700),
    [color, paint] = React.useState("#354dd7"),
    [alpha, fade] = React.useState(100),
    [copy, write] = React.useState("本月报告 · 12,580"),
    [theme, choose] = React.useState("light");
  const tint =
    color +
    Math.round(alpha * 2.55 + 0.00001)
      .toString(16)
      .padStart(2, "0");
  return (
    <section className="rfx-typeproof" aria-label="主题与排版校样">
      <style>{styles}</style>
      <div className="tools">
        <label>
          字号
          <select value={size} onChange={(e) => resize(+e.target.value)}>
            {[14, 16, 20, 25, 31, 39].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          字重
          <select value={weight} onChange={(e) => bold(+e.target.value)}>
            {[400, 500, 700].map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </label>
        <label>
          主题
          <select value={theme} onChange={(e) => choose(e.target.value)}>
            <option value="light">浅色</option>
            <option value="dark">深色</option>
          </select>
        </label>
      </div>
      <input
        value={copy}
        aria-label="预览文字"
        maxLength={80}
        onChange={(e) => write(e.target.value)}
      />
      <div
        data-theme={theme}
        className="sample"
        style={
          {
            "--tint": tint,
            background: "var(--dk-subtle,#f4f6fb)",
            color: "var(--dk-text,#14192b)",
          } as React.CSSProperties
        }
      >
        <b
          style={{
            fontWeight: weight,
            fontSize: "var(--dk-size-" + size + "," + size + "px)",
          }}
        >
          {copy || "输入预览文字"}
        </b>
        <p>正文 · 归档前核对季度与单位。</p>
        <div className="fill" />
      </div>
      <div className="tools">
        <label>
          强调色
          <input
            type="color"
            value={color}
            onChange={(e) => paint(e.target.value)}
          />
        </label>
        <label>
          不透明度 {alpha}%
          <input
            type="range"
            value={alpha}
            onChange={(e) => fade(+e.target.value)}
          />
        </label>
      </div>
      <output>
        {tint} · {size}px / {weight} · 仅局部预览
      </output>
    </section>
  );
}
