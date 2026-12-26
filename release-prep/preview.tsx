import React from "react";
import { createRoot } from "react-dom/client";
import { Archive } from "./Archive";
import "../src/styles.css";

createRoot(document.getElementById("app")!).render(
  <main className="dk" style={{ padding: "var(--dk-space-5)" }}>
    <Archive />
  </main>,
);
