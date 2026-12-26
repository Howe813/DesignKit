import fs from "node:fs";
import assert from "node:assert/strict";
import { catalog } from "./catalog.mjs";
const dir = "site/library/";
const src = "research/visual-library/";
assert.deepEqual(
  JSON.parse(fs.readFileSync(src + "manifest.json", "utf8")),
  catalog(),
  "Expected clean DesignKit checkout",
);
fs.mkdirSync(dir);
for (const name of ["index.html", "library.css", "library.js", "manifest.json"])
  fs.copyFileSync(src + name, dir + name);
fs.copyFileSync("tokens/tokens.css", dir + "tokens.css");
const lock = JSON.parse(fs.readFileSync("package-lock.json", "utf8"));
const included = Object.keys(lock.packages).filter(
  (key) =>
    key && (!lock.packages[key].dev || key === "node_modules/lucide-react"),
);
const notices = included.map((key) => {
  assert(/^node_modules\/(?:@[\w-]+\/)?[\w-]+$/.test(key));
  return (
    key.slice(13) +
    " " +
    lock.packages[key].version +
    "\n" +
    fs.readFileSync(key + "/LICENSE", "utf8")
  );
});
fs.writeFileSync("site/THIRD-PARTY-NOTICES.txt", notices.join("\n\n"));
import { build } from "vite";
// Classic scripts work in the opaque sandbox without granting allow-same-origin.
await build({
  configFile: false,
  publicDir: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: dir,
    emptyOutDir: false,
    lib: {
      entry: "release-prep/preview.tsx",
      formats: ["iife"],
      name: "DesignKitArchive",
      fileName: () => "archive.js",
      cssFileName: "archive",
    },
  },
});
for (const file of ["archive.js", "archive.css"])
  assert(fs.existsSync(dir + file), file);
fs.writeFileSync(
  dir + "archive.html",
  `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';script-src 'self';style-src 'self' 'unsafe-inline';base-uri 'none';form-action 'none'"><title>归档与撤销</title><link rel="stylesheet" href="./archive.css"><body class="dk"><div id="app"></div><script src="./archive.js"></script></body></html>`,
);
fs.writeFileSync(dir + "manifest.json", JSON.stringify(catalog(true), null, 2));
