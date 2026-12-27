// npm install react@19 react-dom@19 @tanstack/react-table@8.21.3
import React from "react";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
const data = [
    { n: "华东", v: 240 },
    { n: "华南", v: 118 },
    { n: "华北", v: 502 },
  ],
  columns = [
    { accessorKey: "n", header: "区域" },
    { accessorKey: "v", header: "订单数" },
  ];
function Table() {
  let t = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  return (
    <table>
      <thead>
        {t.getHeaderGroups().map((g) => (
          <tr key={g.id}>
            {g.headers.map((h) => (
              <th key={h.id}>
                <button onClick={h.column.getToggleSortingHandler()}>
                  {h.column.columnDef.header}{" "}
                  {{ asc: "↑", desc: "↓" }[h.column.getIsSorted()] ||
                    "↕"}
                </button>
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {t.getRowModel().rows.map((r) => (
          <tr key={r.id}>
            {r.getVisibleCells().map((c) => (
              <td key={c.id}>{c.getValue()}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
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
