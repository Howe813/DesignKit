import fs from "node:fs";
const { base, light, dark } = JSON.parse(fs.readFileSync("tokens/tokens.json"));
function block(selector, map) {
  return (
    selector +
    " {\n" +
    Object.entries(map)
      .map(
        ([k, v]) =>
          "  --dk-" +
          k +
          ": " +
          (Object.hasOwn(base, v) ? "var(--dk-" + v + ")" : v) +
          ";",
      )
      .join("\n") +
    "\n}\n"
  );
}
fs.writeFileSync(
  "tokens/tokens.css",
  block(":root", base) +
    block(':root, [data-theme="light"]', light) +
    block('[data-theme="dark"]', dark) +
    "@media (prefers-color-scheme: dark) {\n" +
    block(":root:not([data-theme])", dark) +
    "}\n",
);
