// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-filemenu{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-filemenu *{box-sizing:border-box}
.rfx-filemenu :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-filemenu button{min-width:44px;cursor:pointer}
.rfx-filemenu button:disabled{opacity:.6;cursor:not-allowed}
.rfx-filemenu button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-filemenu button:enabled:active{transform:translateY(1px)}
.rfx-filemenu button[aria-pressed=true],.rfx-filemenu button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-filemenu :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-filemenu .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-filemenu small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-filemenu strong{font-size:var(--dk-size-20,20px)}
.rfx-filemenu .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-filemenu :is(fieldset,div,label,details){min-width:0}
.rfx-filemenu :is(textarea,select){max-width:100%;display:block}
.rfx-filemenu :is(input,textarea){accent-color:var(--ink)}
.rfx-filemenu :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-filemenu label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-filemenu .grow{flex:1;min-width:0}
.rfx-filemenu :is(input[type=range],textarea){width:100%;padding:0}
.rfx-filemenu output{color:var(--dk-text-secondary,#505c73)}
.rfx-filemenu dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-filemenu dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-filemenu :is(button,summary){touch-action:manipulation}
.rfx-filemenu summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-filemenu *{animation:none!important;transition:none!important}}
.rfx-filemenu .file{padding:20px;text-align:start;touch-action:manipulation;-webkit-touch-callout:none;user-select:none}
.rfx-filemenu dialog{position:fixed;margin:0;padding:6px;width:220px}
.rfx-filemenu dialog button{display:block;width:100%;text-align:start;border:none}
.rfx-filemenu dialog::backdrop{background:transparent}`;
export function FileActions() {
  const [pinned, pin] = React.useState(false),
    [hidden, hide] = React.useState(false),
    [dense, compact] = React.useState(false);
  const ref = React.useRef<HTMLDialogElement>(null),
    trigger = React.useRef<HTMLButtonElement>(null),
    pressed = React.useRef<EventTarget | null>(null),
    timer = React.useRef<number | undefined>(undefined);
  function stop() {
    window.clearTimeout(timer.current);
  }
  React.useEffect(() => stop, []);
  function open(x: number, y: number) {
    const el = ref.current;
    if (!el || el.open) return;
    pressed.current = null;
    trigger.current?.focus({ preventScroll: true });
    el.showModal();
    el.style.left =
      Math.max(0, Math.min(innerWidth - el.offsetWidth - 6, x)) + "px";
    el.style.top =
      Math.max(0, Math.min(innerHeight - el.offsetHeight - 6, y)) + "px";
    el.querySelector("button")?.focus();
  }
  return (
    <section className="rfx-filemenu" aria-label="文件快捷菜单">
      <style>{styles}</style>
      <button
        type="button"
        className="file"
        ref={trigger}
        style={{ padding: dense ? "8px" : "20px" }}
        aria-haspopup="dialog"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          open(r.left, r.bottom);
        }}
        onKeyDown={(e) => {
          if ((e.shiftKey && e.key === "F10") || e.key === "ContextMenu") {
            e.preventDefault();
            e.currentTarget.click();
          }
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          open(e.clientX, e.clientY);
        }}
        onPointerDown={(e) => {
          if (e.pointerType === "touch") {
            stop();
            timer.current = window.setTimeout(
              () => open(e.clientX, e.clientY),
              500,
            );
          }
        }}
        onPointerMove={stop}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        <strong>月报.csv</strong>　{pinned ? "已置顶" : "未置顶"}
        <br />
        {hidden ? "详情已隐藏" : "48 KB · 本地示例"}　⋯
      </button>
      <small>轻点、右键、长按或按 Shift + F10。用上下键移动，Esc 退出。</small>
      <dialog
        aria-label="文件操作"
        ref={ref}
        onPointerDownCapture={(e) => {
          pressed.current = e.target;
        }}
        onPointerCancelCapture={() => {
          pressed.current = null;
        }}
        onClickCapture={(e) => {
          // 长按打开后，抬手可能在菜单内合成点击。键盘激活没有按指针的前置事件。
          const origin = pressed.current;
          pressed.current = null;
          if (e.detail > 0 && !origin) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          // 等本次 click 已命中遮罩再关闭，避免指针抬起时穿透下层按钮。
          if (origin === e.currentTarget && e.target === e.currentTarget) {
            e.stopPropagation();
            e.currentTarget.close();
          }
        }}
        onKeyDown={(e) => {
          if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
          e.preventDefault();
          const bs = Array.from(e.currentTarget.querySelectorAll("button"));
          bs[
            (bs.indexOf(document.activeElement as HTMLButtonElement) +
              (e.key === "ArrowUp" ? -1 : 1) +
              bs.length) %
              bs.length
          ].focus();
        }}
      >
        <button
          type="button"
          aria-pressed={pinned}
          onClick={() => {
            pin(!pinned);
            ref.current?.close();
          }}
        >
          {pinned ? "取消置顶" : "置顶"}
        </button>
        <button
          type="button"
          aria-pressed={hidden}
          onClick={() => hide(!hidden)}
        >
          {hidden ? "显示详情" : "隐藏详情"}
        </button>
        <button
          type="button"
          aria-pressed={dense}
          onClick={() => compact(!dense)}
        >
          紧凑布局
        </button>
        <button type="button" onClick={() => ref.current?.close()}>
          关闭菜单
        </button>
      </dialog>
    </section>
  );
}
