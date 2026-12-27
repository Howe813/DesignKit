import * as React from "react";
const styles = `.rfx-contrast{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-contrast *{box-sizing:border-box}
.rfx-contrast :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-contrast button{cursor:pointer}
.rfx-contrast button:disabled{opacity:.6;cursor:not-allowed}
.rfx-contrast button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-contrast button:enabled:active{transform:translateY(1px)}
.rfx-contrast button[aria-pressed=true],.rfx-contrast button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-contrast :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-contrast .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-contrast small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-contrast strong{font-size:var(--dk-size-20,20px)}
.rfx-contrast .sample{padding:24px;border-radius:var(--dk-radius,10px);font-size:16px}
.rfx-contrast .sample b{display:block;font-size:26px}
.rfx-contrast label{min-width:0;flex:1}
.rfx-contrast input{display:block;width:100%;font-family:var(--dk-mono,monospace)}
.rfx-contrast output{padding:12px;background:var(--wash);border-radius:6px}`;
export function ContrastLab() {
  const [fg, setFg] = React.useState("#505c73"),
    [bg, setBg] = React.useState("#ffffff");
  function valid(s: string) {
    return /^#[a-f0-9]{6}$/i.test(s);
  }
  function luminance(hex: string) {
    return [0.2126, 0.7152, 0.0722].reduce((sum, c, i) => {
      const x = parseInt(hex.slice(i * 2 + 1, i * 2 + 3), 16) / 255;
      return (
        sum + c * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  }
  const a = luminance(fg),
    b = luminance(bg),
    ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const ok = valid(fg) && valid(bg);
  return (
    <section className="rfx-contrast" aria-label="文字对比度">
      <style>{styles}</style>
      <div className="tools">
        <label>
          文字
          <input
            value={fg}
            aria-invalid={!valid(fg)}
            onChange={(e) => setFg(e.target.value)}
          />
        </label>
        <label>
          背景
          <input
            value={bg}
            aria-invalid={!valid(bg)}
            onChange={(e) => setBg(e.target.value)}
          />
        </label>
      </div>
      {ok && (
        <div className="sample" style={{ color: fg, background: bg }}>
          <b>项目归档</b>已保存 12 份报告
        </div>
      )}
      <output>
        {ok ? (
          <>
            <strong>{(Math.floor(ratio * 100) / 100).toFixed(2)} ∶ 1</strong>
            <br />
            正文 4.5　{ratio >= 4.5 ? "通过" : "未通过"}　大字 3　
            {ratio >= 3 ? "通过" : "未通过"}
          </>
        ) : (
          "请输入六位十六进制颜色，例如 #14192b"
        )}
      </output>
      <div className="tools">
        <button
          type="button"
          className="primary"
          disabled={!valid(bg)}
          onClick={() =>
            setFg(
              (b + 0.05) / 0.05 >= 1.05 / (b + 0.05) ? "#000000" : "#ffffff",
            )
          }
        >
          选用对比更高的黑或白
        </button>
        <button
          type="button"
          onClick={() => {
            setFg(bg);
            setBg(fg);
          }}
        >
          交换
        </button>
        <button
          type="button"
          onClick={() => {
            setFg("#78839a");
            setBg("#ffffff");
          }}
        >
          低对比示例
        </button>
      </div>
      <small>
        WCAG AA · 仅检查不透明纯色。按原始值判定，显示值向下保留两位。
      </small>
    </section>
  );
}
