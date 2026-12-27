// DesignKit 原创本地示例 · 参考 BoardUI 公开行为，来源与许可见 组件包 THIRD_PARTY.md 或离线手册 NOTICES.txt
import * as React from "react";
const styles = `.rfx-workspace{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-workspace *{box-sizing:border-box}
.rfx-workspace :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-workspace button{min-width:44px;cursor:pointer}
.rfx-workspace button:disabled{opacity:.6;cursor:not-allowed}
.rfx-workspace button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-workspace button:enabled:active{transform:translateY(1px)}
.rfx-workspace button[aria-pressed=true],.rfx-workspace button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-workspace :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-workspace .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-workspace small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-workspace strong{font-size:var(--dk-size-20,20px)}
.rfx-workspace .sheet{background:var(--wash);border-radius:var(--dk-radius,10px);padding:16px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.rfx-workspace :is(fieldset,div,label,details){min-width:0}
.rfx-workspace :is(textarea,select){max-width:100%;display:block}
.rfx-workspace :is(input,textarea){accent-color:var(--ink)}
.rfx-workspace :is(input[type=radio],input[type=checkbox]){vertical-align:middle;min-height:20px;width:20px}
.rfx-workspace label{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
.rfx-workspace .grow{flex:1;min-width:0}
.rfx-workspace :is(input[type=range],textarea){width:100%;padding:0}
.rfx-workspace output{color:var(--dk-text-secondary,#505c73)}
.rfx-workspace dialog{padding:20px;border:1px solid var(--edge);background:var(--paper);color:inherit;max-width:min(420px,94vw);border-radius:var(--dk-radius,10px);overflow:auto}
.rfx-workspace dialog::backdrop{background:var(--dk-scrim,#0006)}
.rfx-workspace :is(button,summary){touch-action:manipulation}
.rfx-workspace summary{cursor:pointer;min-height:44px;padding:10px}
@media(prefers-reduced-motion:reduce){.rfx-workspace *{animation:none!important;transition:none!important}}
.rfx-workspace .branch{display:grid;gap:4px;padding-inline-start:18px;border-inline-start:2px solid var(--edge)}
.rfx-workspace .branch button{text-align:start}
.rfx-workspace nav{display:grid;gap:8px}
.rfx-workspace details{border-bottom:1px solid var(--edge)}`;
export function WorkspaceRail() {
  const [tab, choose] = React.useState("主页"),
    [team, setTeam] = React.useState("研发组"),
    [word, search] = React.useState(""),
    [item, select] = React.useState("总览"),
    [open, expand] = React.useState(true);
  const sections: Record<string, string[]> = {
    主页: ["总览", "周报", "归档"],
    聊天: ["草稿", "讨论记录"],
    团队: ["成员", "权限"],
  };
  function jump(group: string, name: string) {
    choose(group);
    select(name);
    search("");
  }
  return (
    <section className="rfx-workspace" aria-label="工作区导航">
      <style>{styles}</style>
      <div className="tools">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => expand(!open)}
        >
          {open ? "收起侧栏" : "展开侧栏"}
        </button>
        <label>
          空间
          <select value={team} onChange={(e) => setTeam(e.target.value)}>
            <option>研发组</option>
            <option>编辑组</option>
          </select>
        </label>
      </div>
      {open && (
        <nav className="sheet" aria-label="分区目录">
          <div className="tools">
            {Object.keys(sections).map((k) => (
              <button
                type="button"
                key={k}
                aria-pressed={tab === k}
                onClick={() => jump(k, sections[k][0])}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="tools">
            <input
              className="grow"
              type="search"
              aria-label="搜索所有目录"
              placeholder="搜索所有目录"
              value={word}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") search("");
              }}
            />
            <button type="button" disabled={!word} onClick={() => search("")}>
              清空
            </button>
          </div>
          {Object.entries(sections).map(([group, list]) => {
            const matches = list.filter((x) => x.includes(word));
            return (
              matches.length > 0 && (
                <details
                  key={group + tab + word}
                  open={group === tab || !!word}
                >
                  <summary>
                    {group} · {matches.length}
                  </summary>
                  <div className="branch">
                    {matches.map((name) => (
                      <button
                        type="button"
                        key={name}
                        aria-pressed={item === name}
                        onClick={() => jump(group, name)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </details>
              )
            );
          })}
          {!Object.values(sections)
            .flat()
            .some((x) => x.includes(word)) && <output>无匹配目录</output>}
        </nav>
      )}
      <div className="tools">
        <button type="button" onClick={() => jump("主页", "总览")}>
          {team}
        </button>{" "}
        /{" "}
        <button type="button" onClick={() => jump(tab, sections[tab][0])}>
          {tab}
        </button>{" "}
        / <output>{item}</output>
      </div>
    </section>
  );
}
