import * as React from "react";
import { Command } from "cmdk";
const styles = `.rfx-access{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-access *{box-sizing:border-box}
.rfx-access button,.rfx-access input,.rfx-access select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-access button{cursor:pointer;min-width:44px}
.rfx-access button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-access button:disabled{opacity:.55;cursor:not-allowed}
.rfx-access button[aria-pressed=true],.rfx-access button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-access :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-access .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-access small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-access dialog{color:inherit;background:var(--paper);border:1px solid var(--dk-border,#abc);border-radius:14px;width:min(92vw,440px);padding:16px}
.rfx-access dialog::backdrop{background:#121e355e}
.rfx-access input{flex:1}
.rfx-access [cmdk-list]{margin:12px 0;max-height:42vh;overflow:auto}
.rfx-access [cmdk-item]{display:flex;gap:8px;padding:12px;align-items:center;cursor:pointer;border-radius:7px}
.rfx-access [cmdk-item][aria-selected=true]{background:var(--wash);box-shadow:inset 3px 0 var(--ink)}
.rfx-access [cmdk-item] span{color:var(--ink);font-size:12px}
.rfx-access [cmdk-item] small{margin-left:auto}
@media(prefers-reduced-motion:reduce){.rfx-access *,.rfx-access *::before,.rfx-access *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function AccessFinder({
  items = [
    { label: "趋势报告", group: "分析" },
    { label: "成员管理", group: "团队", reason: "仅管理员可用" },
    { label: "创建项目", group: "项目", fresh: true },
  ],
  onChoose,
}: {
  items?: readonly {
    label: string;
    group: string;
    reason?: string;
    fresh?: boolean;
  }[];
  onChoose?: (label: string) => void;
} = {}) {
  const [msg, set] = React.useState("演示权限 · 访客"),
    [q, type] = React.useState("");
  const dlg = React.useRef<HTMLDialogElement>(null);
  return (
    <section className="rfx-access">
      <style>{styles}</style>
      <button
        type="button"
        onClick={() => {
          type("");
          dlg.current?.showModal();
        }}
      >
        查找操作
      </button>
      <output>{msg}</output>
      <dialog aria-label="分类检索" ref={dlg}>
        <Command label="查找操作" loop>
          <div className="row">
            <Command.Input
              autoFocus
              value={q}
              onValueChange={type}
              placeholder="搜索名称或分类"
            />
            <button type="button" onClick={() => dlg.current?.close()}>
              关闭
            </button>
          </div>
          <Command.List>
            <Command.Empty>无匹配，请换个关键词</Command.Empty>
            {items.map(({ label, group, reason, fresh }, i) => (
              <Command.Item
                key={i}
                value={label + " " + group + " " + i}
                onSelect={() => {
                  set(reason ? label + " · " + reason : "已选择 " + label);
                  dlg.current?.close();
                  if (!reason) onChoose?.(label);
                }}
              >
                <b>{label}</b>
                {fresh && <span>新</span>}
                {reason && <span>受限</span>}
                <small>{group}</small>
              </Command.Item>
            ))}
          </Command.List>
          <small>↑ ↓ 选择 · 回车查看 · Esc 关闭</small>
        </Command>
      </dialog>
    </section>
  );
}
