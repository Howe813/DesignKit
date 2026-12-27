// Derive a standalone file per preset from the actual renderer.
import fs from "node:fs";
import ts from "typescript";
const read = (f) => fs.readFileSync("src/texture-effects/" + f, "utf8").trim();
const strip = (s) => s.replace(/^import .*$/gm, "").trim();
const catalog = read("catalog.ts");
const target = "docs/paint";
fs.mkdirSync(target, { recursive: true });
let count = 0;
for (const key of ["lattice", "bands", "facets", "floral"]) {
  const ast = ts.createSourceFile(
    key + ".ts",
    read(key + ".ts"),
    ts.ScriptTarget.Latest,
    true,
  );
  for (const part of ast.statements) {
    if (ts.isImportDeclaration(part)) continue;
    const name =
      part.name?.text || part.declarationList.declarations[0].name.text;
    const row = catalog.split("\n").find((l) => l.includes('["' + name + '",'));
    if (!row) throw Error(name);
    const output = [
      'import * as React from "react";',
      "// " + name + " · DesignKit 1.5.0",
      read("field.ts"),
      part.getText(),
      "const paint = { " + name + " };",
      catalog.replace(
        /const entries = \[[\s\S]*?\] as const;/,
        "const entries = [\n" + row + "\n] as const;",
      ),
      strip(read("motion.ts")),
      strip(read("TextureEffect.tsx")),
    ].join("\n\n");
    fs.writeFileSync(target + "/" + name + ".tsx", output + "\n");
    count++;
  }
}
if (count !== 29) throw Error("Texture manifest changed");
