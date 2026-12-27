import { createRoot } from "react-dom/client";
import { Code } from "./Code";
import html from "../native.html?raw";
import "./studio.css";
const source = html.replace(/<!-- manual -->[\s\S]*?<!-- end -->/g, "");
createRoot(document.querySelector("#code")!).render(
  <Code text={source} file="native.html" />,
);
