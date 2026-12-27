import assert from "node:assert/strict";
import fs from "node:fs";
const read = (file) => fs.readFileSync("catalog/" + file + ".tsv", "utf8").trim().split(/\r?\n/).slice(1);
const imports = new Map();
for (const line of read("exports")) {
  const [path, name] = line.split("\t");
  assert(/^@howeg\/designkit(\/[\w/-]+)?$/.test(path));
  if (!imports.has(path)) imports.set(path, await import(path));
  assert(Object.hasOwn(imports.get(path), name), path + " " + name);
}
assert.equal(read("variants").length, 556);
assert.equal(new Set(read("variants").map(l=>l.split("\t")[1])).size, 359);
assert.equal(read("reference-effects").length,17);
console.log(read("exports").length, "bindings verified across", imports.size, "imports");
