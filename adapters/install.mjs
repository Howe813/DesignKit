import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const source = fileURLToPath(new URL("../", import.meta.url));
const [target, tool, mode, ...extra] = process.argv.slice(2);
const tools = {
  codex: [".agents"],
  muse: [".agents"],
  antigravity: [".agents"],
  claude: [".claude"],
  all: [".agents", ".claude"],
};
if (
  !target ||
  !Object.hasOwn(tools, tool) ||
  (mode && mode !== "--apply") ||
  extra.length
)
  throw Error(
    "node adapters/install.mjs EXISTING_PROJECT codex|muse|antigravity|claude|all [--apply]",
  );
const root = fs.realpathSync(target);
if (
  !fs.statSync(root).isDirectory() ||
  [path.parse(root).root, fs.realpathSync(homedir())].includes(root)
)
  throw Error("Choose a dedicated project directory");
const files = new Map();
const get = (rel) => fs.readFileSync(path.join(source, rel));
function collect(dir) {
  for (const e of fs.readdirSync(path.join(source, dir), {
    withFileTypes: true,
  })) {
    const key = dir + "/" + e.name;
    if (e.isDirectory()) collect(key);
    else if (e.isFile()) files.set(key, get(key));
    else throw Error("Unsupported source " + key);
  }
}
collect("skills/designkit");
for (const ext of ["css", "json"])
  files.set(
    "skills/designkit/assets/tokens." + ext,
    get("tokens/tokens." + ext),
  );
const plan = new Map();
for (const prefix of tools[tool]) {
  for (const [rel, data] of files) plan.set(prefix + "/" + rel, data);
  const instruction = prefix === ".claude" ? "CLAUDE.md" : "AGENTS.md";
  plan.set(
    instruction,
    get(instruction)
      .toString()
      .replace("skills/designkit/", prefix + "/skills/designkit/"),
  );
}
plan.set("DESIGN.md", get("DESIGN.md"));
function probe(p) {
  return fs.lstatSync(p, { throwIfNoEntry: false });
}
function validate(rel) {
  let p = root;
  for (const name of rel.split("/").slice(0, -1)) {
    p = path.join(p, name);
    const s = probe(p);
    if (
      s &&
      (!s.isDirectory() ||
        s.isSymbolicLink() ||
        path.relative(root, fs.realpathSync(p)) !== path.relative(root, p))
    )
      throw Error("Unsafe parent " + p);
  }
}
const pending = [];
for (const [rel, data] of plan) {
  validate(rel);
  const dest = path.join(root, rel);
  const old = probe(dest);
  if (old) {
    if (old.isSymbolicLink() || !old.isFile())
      throw Error("Unsafe target " + dest);
    if (fs.readFileSync(dest).equals(Buffer.from(data))) continue;
    if (rel.includes("/"))
      throw Error("Skill conflict. No files written. Compare " + dest);
    console.log(
      "PRESERVE existing project instructions. Review manually:",
      rel,
    );
    continue;
  }
  pending.push([rel, data]);
}
for (const [rel, data] of pending) {
  console.log(mode ? "CREATE" : "PLAN", rel);
  if (mode) {
    validate(rel);
    const dest = path.join(root, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, data, { flag: "wx" });
  }
}
console.log(root, pending.length, mode ? "created" : "planned");
