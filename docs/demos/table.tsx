import { useState } from "react";

import { GridTable } from "@howeg/designkit/interactions/table";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [data] = useState(() =>
    ["华东", "华南", "华东", "华北", "华南"].map((region, i) => ({
      region,
      id: "A" + (i + 1),
      amount: [56, 101, 24, 150, 60][i],
    })),
  );
  const [columns] = useState([
    { header: "区域", accessorKey: "region" },
    { header: "订单", accessorKey: "id", enableGrouping: false },
    { header: "金额", accessorKey: "amount", enableGrouping: false },
  ]);
  return (
    <GridTable
      label="订单"
      getRowId={(r) => r.id}
      data={data}
      columns={columns}
      initialState={{ pagination: { pageIndex: 0, pageSize: 3 } }}
    />
  );
}
