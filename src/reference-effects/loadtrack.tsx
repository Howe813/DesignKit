// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-loadtrack{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-loadtrack *{box-sizing:border-box}
.rfx-loadtrack :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-loadtrack button{min-width:44px;cursor:pointer}
.rfx-loadtrack button:disabled{opacity:.6;cursor:not-allowed}
.rfx-loadtrack button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-loadtrack button:enabled:active{transform:translateY(1px)}
.rfx-loadtrack button[aria-pressed=true],.rfx-loadtrack button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-loadtrack :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-loadtrack .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-loadtrack small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-loadtrack strong{font-size:var(--dk-size-20,20px)}
.rfx-loadtrack .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-loadtrack :is(fieldset,div,label,details){min-width:0}
.rfx-loadtrack :is(textarea,select){max-width:100%;display:block}
.rfx-loadtrack :is(input,textarea){accent-color:var(--ink)}
.rfx-loadtrack :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-loadtrack label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-loadtrack .grow{flex:1;min-width:0}
.rfx-loadtrack :is(input[type=range],textarea){width:100%;padding:0}
.rfx-loadtrack output{color:var(--dk-text-secondary,#505c73)}
.rfx-loadtrack dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-loadtrack dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-loadtrack :is(button,summary){touch-action:manipulation}
.rfx-loadtrack summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-loadtrack *{animation:none!important;transition:none!important}}
.rfx-loadtrack .skeleton{height:16px;border-radius:8px;background:linear-gradient(110deg,var(--wash),var(--paper),var(--wash));background-size:200% 100%;animation:dkLoadSweep 1s linear infinite}
.rfx-loadtrack .spin{display:inline-block;width:24px;height:24px;border:3px solid var(--edge);border-right-color:transparent;border-radius:50%;animation:dkLoadSpin .8s linear infinite}
.rfx-loadtrack svg{width:78px;height:78px}
.rfx-loadtrack progress{accent-color:var(--ink);width:100%}
@keyframes dkLoadSweep{to{background-position:200% 0}}
@keyframes dkLoadSpin{to{transform:rotate(1turn)}}`;
export function LoadTrack() {
  const [name, file] = React.useState("样例.csv"),
    [n, set] = React.useState(0),
    [running, run] = React.useState(false),
    [bad, error] = React.useState("");
  React.useEffect(() => {
    if (!running) return;
    if (n === 100) {
      run(false);
      return;
    }
    const id = window.setTimeout(() => set(n + 5), n === 0 ? 650 : 130);
    return () => window.clearTimeout(id);
  }, [n, running]);
  return (
    <section className="rfx-loadtrack" aria-label="处理进度">
      <style>{styles}</style>
      <label>
        选择 CSV（≤100 KB）
        <input
          type="file"
          accept=".csv"
          disabled={running}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            e.target.value = "";
            const ok = /\.csv$/i.test(f.name) && f.size <= 100000;
            file(ok ? f.name : "");
            error(ok ? "" : "请选择不超过 100 KB 的 CSV");
            set(0);
          }}
        />
      </label>
      <small>只检查名称和大小，处理进度为本地模拟，不读取或上传内容。</small>
      <div className="sheet">
        <b>{name || bad}</b>
        {running && n === 0 ? (
          <>
            <div className="skeleton" />
            <div className="tools">
              <span className="spin" />
              准备中
            </div>
          </>
        ) : (
          <div className="tools">
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="var(--edge)"
                strokeWidth="3"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                pathLength="100"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="6"
                strokeDasharray={n + " 100"}
                transform="rotate(-90 40 40)"
              />
              <text x="40" y="45" fill="currentColor" textAnchor="middle">
                {n}%
              </text>
            </svg>
            <div className="grow">
              <progress max={100} value={n} aria-label="处理进度" />
              <output>
                {n === 100
                  ? "已完成"
                  : running
                    ? "处理中"
                    : n
                      ? "已暂停"
                      : "待开始"}
              </output>
            </div>
          </div>
        )}
      </div>
      <div className="tools">
        <button
          type="button"
          disabled={!name}
          className="primary"
          onClick={() => {
            if (n === 100) set(0);
            run(!running);
          }}
        >
          {running ? "暂停" : n === 100 ? "重新处理" : n ? "继续" : "开始处理"}
        </button>
        <button
          type="button"
          onClick={() => {
            run(false);
            set(0);
            error("");
            file("样例.csv");
          }}
        >
          取消并重置
        </button>
      </div>
    </section>
  );
}
