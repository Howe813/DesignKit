import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  getExpandedRowModel,
  getPaginationRowModel,
  flexRender,
  type TableOptions,
} from "@tanstack/react-table";
import { Button } from "../index.js";
export function GridTable<T>({
  label,
  ...options
}: Omit<TableOptions<T>, "getCoreRowModel"> & { label: string }) {
  const t = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    ...options,
  });
  const state = t.getState(),
    cols = t.getAllLeafColumns(),
    title = (c: (typeof cols)[number]) =>
      typeof c.columnDef.header === "string" ? c.columnDef.header : c.id;
  return (
    <div className="dk-x">
      <div className="dk-tools">
        <input
          className="dk-input"
          type="search"
          aria-label="筛选记录"
          placeholder="筛选记录"
          value={state.globalFilter ?? ""}
          onChange={(e) => t.setGlobalFilter(e.target.value)}
        />
        <select
          className="dk-input"
          aria-label="分组"
          value={state.grouping[0] ?? ""}
          onChange={(e) => {
            t.setGrouping(e.target.value ? [e.target.value] : []);
            t.setPageIndex(0);
          }}
        >
          <option value="">不分组</option>
          {cols
            .filter((c) => c.getCanGroup() && c.getIsVisible())
            .map((c) => (
              <option key={c.id} value={c.id}>
                按{title(c)}分组
              </option>
            ))}
        </select>
        <details>
          <summary>显示列</summary>
          {cols.map((c) => (
            <label key={c.id}>
              <input
                type="checkbox"
                checked={c.getIsVisible()}
                disabled={
                  !c.getCanHide() ||
                  c.getIsGrouped() ||
                  (c.getIsVisible() && t.getVisibleLeafColumns().length === 1)
                }
                onChange={c.getToggleVisibilityHandler()}
              />
              {title(c)}
            </label>
          ))}
        </details>
      </div>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        style={{ overflowX: "auto" }}
      >
        <table className="dk-table" aria-label={label}>
          <thead>
            {t.getHeaderGroups().map((g) => (
              <tr key={g.id}>
                {g.headers.map((h) => {
                  const c = h.column,
                    s = c.getIsSorted(),
                    content = flexRender(c.columnDef.header, h.getContext());
                  return (
                    <th
                      key={h.id}
                      colSpan={h.colSpan}
                      aria-sort={
                        s === "asc"
                          ? "ascending"
                          : s === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {h.isPlaceholder ? null : c.getCanSort() ? (
                        <Button
                          variant="quiet"
                          onClick={c.getToggleSortingHandler()}
                        >
                          {content} {s === "asc" ? "↑" : s ? "↓" : "↕"}
                        </Button>
                      ) : (
                        content
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {t.getRowModel().rows.map((r) => (
              <tr key={r.id}>
                {r.getVisibleCells().map((c) => (
                  <td key={c.id} data-num={typeof c.getValue() === "number"}>
                    {c.getIsGrouped() ? (
                      <Button
                        onClick={r.getToggleExpandedHandler()}
                        aria-expanded={r.getIsExpanded()}
                      >
                        {r.getIsExpanded() ? "−" : "+"} {String(c.getValue())} (
                        {r.subRows.length})
                      </Button>
                    ) : c.getIsPlaceholder() ? null : (
                      flexRender(
                        c.getIsAggregated()
                          ? (c.column.columnDef.aggregatedCell ??
                              c.column.columnDef.cell)
                          : c.column.columnDef.cell,
                        c.getContext(),
                      )
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="dk-row">
        <Button
          disabled={!t.getCanPreviousPage()}
          onClick={() => t.previousPage()}
        >
          上一页
        </Button>
        <output>
          {t.getPageCount()
            ? state.pagination.pageIndex + 1 + " / " + t.getPageCount()
            : "没有匹配记录"}
        </output>
        <Button disabled={!t.getCanNextPage()} onClick={() => t.nextPage()}>
          下一页
        </Button>
      </div>
    </div>
  );
}
