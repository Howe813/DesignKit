import fs from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import path from "node:path";
const npm = process.env.npm_execpath;
delete process.env.npm_config_allow_scripts;
function run(cwd, ...args) {
  return execFileSync(process.execPath, args, { cwd, encoding: "utf8" }).trim();
}
const [pkg] = JSON.parse(run(".", npm, "pack", "--json"));
assert(
  pkg.files.every((f) =>
    /^(README.md|package.json|dist\/|tokens\/|src\/styles.css)/.test(f.path),
  ),
);
const cwd = fs.mkdtempSync(path.resolve(".consumer-"));
function write(file, body) {
  fs.writeFileSync(path.join(cwd, file), body);
}
write("package.json", JSON.stringify({ private: true, type: "module" }));
run(
  cwd,
  npm,
  "install",
  "--ignore-scripts",
  "--prefer-offline",
  "--no-fund",
  "--no-audit",
  "../" + pkg.filename,
  "react@19",
  "react-dom@19",
  "vite@7",
  "typescript@5",
  "@types/react@19",
  "@types/react-dom@19",
);
write(
  "index.html",
  '<html lang="zh"><div id="root"></div><script type="module" src="/main.tsx"></script></html>',
);
write(
  "main.tsx",
  `import React from 'react'
import {createRoot} from 'react-dom/client'
import {Button, DataTable, TaskProgress} from '@howeg/designkit'
import '@howeg/designkit/styles.css'
createRoot(document.getElementById('root')!).render(<div className="dk"><TaskProgress label="导入" done={1} total={2} status="待批准"/><Button variant="primary">安装测试</Button><DataTable label="价格" rows={[{n:5}]} columns={[{label:"价格",get:x=>x.n}]} rowKey={x=>String(x.n)}/></div>)`,
);
write(
  "check.mjs",
  `import * as kit from '@howeg/designkit'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import assert from 'node:assert/strict'
for(const name of ['styles.css','tokens.json','tokens.css'])assert(import.meta.resolve('@howeg/designkit/'+name).includes('node_modules/@howeg/designkit'))
assert.match(renderToStaticMarkup(createElement(kit.Button,{busy:true},'安装')), /disabled/)
console.log(JSON.stringify(Object.keys(kit)))`,
);
const exports = JSON.parse(run(cwd, "check.mjs"));
run(
  cwd,
  "node_modules/typescript/bin/tsc",
  "--noEmit",
  "--strict",
  "--module",
  "esnext",
  "--moduleResolution",
  "bundler",
  "--jsx",
  "react-jsx",
  "--target",
  "es2022",
  "main.tsx",
);
const build = run(cwd, "node_modules/vite/bin/vite.js", "build");
const report = {
  file: pkg.filename,
  integrity: pkg.integrity,
  files: pkg.files,
  exports,
  build,
  consumer: path.basename(cwd),
};
fs.mkdirSync("evidence/ai", { recursive: true });
fs.writeFileSync("evidence/ai/consumer.json", JSON.stringify(report, null, 2));
console.log(report);
