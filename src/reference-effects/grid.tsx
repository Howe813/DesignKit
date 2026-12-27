import * as React from "react";

const styles = `.rfx-grid{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-grid *{box-sizing:border-box}
.rfx-grid button,.rfx-grid input,.rfx-grid select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-grid button{cursor:pointer;min-width:44px}
.rfx-grid button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-grid button:disabled{opacity:.55;cursor:not-allowed}
.rfx-grid button[aria-pressed=true],.rfx-grid button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-grid :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-grid .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-grid small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-grid .wrap{overflow:auto;padding:6px}
.rfx-grid table{table-layout:fixed;border-collapse:collapse}
.rfx-grid th,.rfx-grid td{text-align:left;padding:6px;border-bottom:1px solid var(--dk-border,#ccc)}
.rfx-grid th button{cursor:col-resize;touch-action:none;float:right}
.rfx-grid td:first-child button{border-color:transparent;text-align:left}
.rfx-grid tr{animation:rfx-row .2s}
.rfx-grid [data-item]{animation:rfx-cell .25s}
@keyframes rfx-cell{from{transform:scale(.92);opacity:.55}}
@keyframes rfx-row{from{opacity:0;transform:translateY(-7px)}}
@media(prefers-reduced-motion:reduce){.rfx-grid *,.rfx-grid *::before,.rfx-grid *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function EditableLedger({
  initial = ["折页", "手册", "海报"],
  onRows,
}: { initial?: readonly string[]; onRows?: (rows: string[]) => void } = {}) {
  const [rows, set] = React.useState(() =>
      initial.map((name, id) => ({ name, id })),
    ),
    next = React.useRef(initial.length);
  const [width, size] = React.useState(164),
    [editing, edit] = React.useState<number | null>(null),
    [value, type] = React.useState(""),
    [message, say] = React.useState("选择名称编辑");
  const region = React.useRef<HTMLDivElement>(null),
    handle = React.useRef({ x: 0, w: 0 }),
    focus = React.useRef<number | null>(null),
    add = React.useRef<HTMLButtonElement>(null);
  React.useLayoutEffect(() => {
    if (focus.current !== null) {
      (
        region.current?.querySelector<HTMLButtonElement>(
          '[data-item="' + focus.current + '"]',
        ) || add.current
      )?.focus();
      focus.current = null;
    }
  }, [rows, editing]);
  function update(list: typeof rows, id: number, text: string) {
    if (
      list.length < rows.length &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const removed = rows.findIndex(
        (r) => !list.some((row) => row.id === r.id),
      );
      const trs = region.current?.querySelectorAll("tbody tr");
      const offset = trs?.[removed]?.getBoundingClientRect().height || 0;
      trs?.forEach((tr, i) => {
        if (i > removed)
          tr.animate?.(
            [
              { transform: "translateY(" + offset + "px)" },
              { transform: "none" },
            ],
            { duration: 210, easing: "ease-out" },
          );
      });
    }
    focus.current = id;
    edit(null);
    set(list);
    say(text);
    onRows?.(list.map((r) => r.name));
  }
  function change(n: number) {
    size(Math.round(Math.min(320, Math.max(112, n))));
  }
  return (
    <section className="rfx-grid">
      <style>{styles}</style>
      <div className="row">
        <button
          type="button"
          ref={add}
          disabled={editing !== null}
          onClick={() => {
            const id = next.current++;
            update(
              [...rows, { name: "样品 " + (id + 1), id }],
              id,
              "已插入一行",
            );
          }}
        >
          新增行
        </button>
        <small>样例 · {rows.length} 行</small>
      </div>
      <div
        className="wrap"
        ref={region}
        tabIndex={0}
        role="region"
        aria-label="样品表，可横向滚动"
      >
        <table style={{ width: width + 122 }}>
          <thead>
            <tr>
              <th style={{ width }}>
                品名{" "}
                <button
                  type="button"
                  aria-label="拖动调整列宽，方向键微调"
                  onPointerDown={(e) => {
                    handle.current = { x: e.clientX, w: width };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId))
                      change(handle.current.w + e.clientX - handle.current.x);
                  }}
                  onKeyDown={(e) => {
                    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                      e.preventDefault();
                      change(width + (e.key === "ArrowLeft" ? -8 : 8));
                    }
                  }}
                >
                  ↔
                </button>
              </th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ id, name }, i) => (
              <tr key={id}>
                <td>
                  {editing === id ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (value.trim())
                          update(
                            rows.map((r) =>
                              r.id === id ? { id, name: value.trim() } : r,
                            ),
                            id,
                            "已保存 " + value.trim(),
                          );
                        else say("名称不能为空");
                      }}
                    >
                      <input
                        aria-label="品名"
                        autoFocus
                        value={value}
                        onChange={(e) => type(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            focus.current = id;
                            edit(null);
                            say("已取消");
                          }
                        }}
                      />
                      <button type="submit">保存</button>
                      <button
                        type="button"
                        onClick={() => {
                          focus.current = id;
                          edit(null);
                          say("已取消");
                        }}
                      >
                        取消
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      data-item={id}
                      disabled={editing !== null}
                      onClick={() => {
                        type(name);
                        edit(id);
                      }}
                    >
                      {name}
                    </button>
                  )}
                </td>
                <td>
                  <button
                    type="button"
                    aria-label={"移除 " + name}
                    disabled={editing !== null}
                    onClick={() =>
                      update(
                        rows.filter((r) => r.id !== id),
                        rows[i + 1]?.id ?? rows[i - 1]?.id ?? -1,
                        "已移除 " + name,
                      )
                    }
                  >
                    移除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <output>
        {message} · {width}px
      </output>
    </section>
  );
}
