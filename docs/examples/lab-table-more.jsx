// npm install react@19 react-dom@19 @tanstack/react-table@8.21.3
import React from "react";

import {
  getFilteredRowModel,
  getGroupedRowModel,
  getPaginationRowModel,
  useReactTable,
  getCoreRowModel,
} from "@tanstack/react-table";
const rows = ["华东", "华南", "华北", "华东", "华南", "华东"].map(
    (region, i) => ({ region, value: 120 + i * 20 }),
  ),
  columns = [
    { accessorKey: "region" },
    { accessorKey: "value", aggregationFn: "sum" },
  ];
function Table() {
  let t = useReactTable({
    data: rows,
    columns,
    initialState: { pagination: { pageSize: 2, pageIndex: 0 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });
  let c = t.getColumn("region"),
    v = t.getColumn("value");
  return (
    <section>
      <input
        aria-label="筛选区域"
        placeholder="筛选区域"
        onChange={(e) => c.setFilterValue(e.target.value)}
      />
      <p>
        <button onClick={() => c.toggleGrouping()}>
          {c.getIsGrouped() ? "取消分组" : "按区域分组"}
        </button>{" "}
        <button onClick={() => v.toggleVisibility()}>
          {v.getIsVisible() ? "隐藏" : "显示"}金额
        </button>
      </p>
      <table>
        <tbody>
          {t.getRowModel().rows.map((r) => (
            <tr key={r.id}>
              {r.getVisibleCells().map((x) => (
                <td key={x.id}>{x.getValue()}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button
        disabled={!t.getCanPreviousPage()}
        onClick={() => t.previousPage()}
      >
        上一页
      </button>{" "}
      {t.getState().pagination.pageIndex + 1} / {t.getPageCount()}{" "}
      <button
        disabled={!t.getCanNextPage()}
        onClick={() => t.nextPage()}
      >
        下一页
      </button>
    </section>
  );
}

export default function Preview() {
  return (
    <>
      <style>{`@scope (.sample-stage) {
  :scope {
    margin: 0;
    color: #202435;
    font:
      16px "Segoe UI",
      system-ui,
      sans-serif;
  }
  :scope {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: safe center;
    position: relative;
    min-height: 320px;
    box-sizing: border-box;
    padding: 20px;
    gap: 12px;
  }
  :scope > * {
    max-width: 100%;
  }
  button {
    cursor: pointer;
  }
  * {
    box-sizing: border-box;
  }
  button,
  input {
    font: inherit;
    min-height: 44px;
    padding: 8px 14px;
    background: white;
    color: #233376;
    border: 1px solid #929db7;
    border-radius: 8px;
  }
  button:hover {
    background: #eff3ff;
  }
  button:active {
    background: #d3dcfc;
  }
  section,
  table,
  [cmdk-root] {
    width: min(380px, 100%);
    border-collapse: collapse;
  }
  td,
  th {
    text-align: right;
    padding: 10px;
    border-bottom: 1px solid #ced4e0;
    font-variant-numeric: tabular-nums;
  }
  td:first-child,
  th:first-child {
    text-align: left;
  }
  small {
    color: #58657d;
  }
}
`}</style>
      <div className="sample-stage">
        <Table />
      </div>
    </>
  );
}
