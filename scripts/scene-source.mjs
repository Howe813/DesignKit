// Extract only declarations used by this scene, including local dependencies.
import ts from "typescript";
import fs from "node:fs";
const parse = (path) =>
  ts.createSourceFile(
    path,
    fs.readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
const root = parse("src/index.tsx");
const defs = new Map();
for (const s of root.statements) {
  if (ts.isImportDeclaration(s) || ts.isExportDeclaration(s)) continue;
  const key = s.name?.text || s.declarationList?.declarations[0]?.name.text;
  if (!key) throw Error(s.getText().slice(0, 40));
  defs.set(key, s);
}
const folder = "docs/parts";
fs.mkdirSync(folder, { recursive: true });
for (const name of fs.readdirSync("docs/scenes")) {
  const scene = parse("docs/scenes/" + name);
  const entry = scene.statements.find(
    (s) =>
      ts.isImportDeclaration(s) &&
      s.moduleSpecifier.text === "@howeg/designkit",
  );
  if (!entry) continue;
  const selected = new Set(),
    ids = new Set();
  function visit(node) {
    if (ts.isIdentifier(node)) {
      ids.add(node.text);
      const def = defs.get(node.text);
      if (def && !selected.has(def)) {
        selected.add(def);
        visit(def);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(entry);
  const lines = [
    "// DesignKit · " + name,
    'import "@howeg/designkit/styles.css";',
  ];
  for (const s of root.statements) {
    if (ts.isImportDeclaration(s)) {
      const b = s.importClause.namedBindings;
      if (ts.isNamespaceImport(b)) {
        if (ids.has(b.name.text)) lines.push(s.getText());
        continue;
      }
      const imports = b.elements
        .filter((x) => ids.has(x.name.text))
        .map((x) => x.getText());
      if (imports.length)
        lines.push(
          "import { " +
            imports.join(", ") +
            " } from " +
            s.moduleSpecifier.getText() +
            ";",
        );
    } else if (selected.has(s)) lines.push(s.getText());
  }
  fs.writeFileSync(
    folder + "/" + name.replace(".tsx", "-parts.tsx"),
    lines.join("\n\n") + "\n",
  );
}
