import * as React from "react";

const styles = `.rfx-compare{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-compare *{box-sizing:border-box}
.rfx-compare button,.rfx-compare input,.rfx-compare select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-compare button{cursor:pointer;min-width:44px}
.rfx-compare button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-compare button:disabled{opacity:.55;cursor:not-allowed}
.rfx-compare button[aria-pressed=true],.rfx-compare button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-compare :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-compare .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-compare small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-compare table{width:100%;table-layout:fixed;border-collapse:collapse}
.rfx-compare th,.rfx-compare td{text-align:left;border-bottom:1px solid var(--dk-border,#ccc);padding:10px 5px}
.rfx-compare th:first-child{width:42%}
@media(prefers-reduced-motion:reduce){.rfx-compare *,.rfx-compare *::before,.rfx-compare *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function PatternCompare({
  entries = [
    ["手风琴", "Accordion", "折叠面板", "单开", "多开"],
    ["气泡", "Tooltip", "提示", "悬停", "聚焦"],
    ["菜单", "Menu", "操作列表", "点击", "右键"],
    ["抽屉", "Drawer", "侧栏", "覆盖", "推开"],
  ],
  pageSize = 2,
}: {
  entries?: readonly (readonly [string, string, string, string, string])[];
  pageSize?: number;
} = {}) {
  const [q, search] = React.useState(""),
    [p, set] = React.useState(0);
  const found = entries.filter((row) =>
      row.join(" ").toLowerCase().includes(q.trim().toLowerCase()),
    ),
    size = Math.max(1, Math.floor(pageSize)),
    pages = Math.max(1, Math.ceil(found.length / size)),
    page = Math.min(p, pages - 1);
  return (
    <section className="rfx-compare">
      <style>{styles}</style>
      <input
        type="search"
        value={q}
        aria-label="搜索别名"
        placeholder="试试 Accordion 或折叠面板"
        onChange={(e) => {
          set(0);
          search(e.target.value);
        }}
      />
      <small>虚构设计规范 · {found.length} 条</small>
      <table>
        <thead>
          <tr>
            <th>名称与别名</th>
            <th>规范 A</th>
            <th>规范 B</th>
          </tr>
        </thead>
        <tbody>
          {found
            .slice(page * size, page * size + size)
            .map(([name, en, alias, a, b]) => (
              <tr key={name}>
                <td>
                  {name}
                  <br />
                  <small>
                    {en} · {alias}
                  </small>
                </td>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
        </tbody>
      </table>
      {!found.length && (
        <button type="button" onClick={() => search("")}>
          无匹配，清空搜索
        </button>
      )}
      <div className="row">
        <button type="button" disabled={!page} onClick={() => set(page - 1)}>
          上一页
        </button>
        <output>
          {page + 1} / {pages}
        </output>
        <button
          type="button"
          disabled={page + 1 >= pages}
          onClick={() => set(page + 1)}
        >
          下一页
        </button>
      </div>
    </section>
  );
}
