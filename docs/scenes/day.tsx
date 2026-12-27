import React, { useState, useEffect } from "react";

import { Calendar } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
export default function View() {
  const [day, date] = useState("");
  return (
    <section>
      <h2>选择结算日</h2>
      <Calendar value={day} onChange={date} />
      <p role="status">{day || "尚未选择日期"}</p>
    </section>
  );
}
