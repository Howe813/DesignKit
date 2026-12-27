import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const skill = fileURLToPath(new URL("../", import.meta.url));
const read = (p) => readFileSync(path.join(skill, p), "utf8");
const rules = [];
const counts = { systems: 4, layout: 6, interaction: 130, craft: 16, product: 21, patterns: 31 };
for (const [source, expected] of Object.entries(counts)) {
  let group = source, sections = 0, count = 0, table = false;
  const header = ({systems:"主体系", interaction:"术语", patterns:"来源"})[source] ?? "要求";
  const lines = read("references/" + source + ".md").split(/\r?\n/);
  function invalid(i, reason) {
    throw Error("references/" + source + ".md:" + (i + 1) + " 格式错误 · " + reason);
  }
  for (const [i, line] of lines.entries()) {
    if (line.startsWith("## ")) {
      group = line.slice(3);
      if (source === "interaction" && !group.startsWith(++sections + ". ")) invalid(i, "章节编号");
    }
    if (!line.includes("|")) { table = false; continue; }
    if (line === header + " | 适用 | 实现 | 例外 | 失败反例") {
      if (lines[i + 1] !== "---|---|---|---|---") invalid(i + 1, "缺少分隔行");
      table = true;
      continue;
    }
    if (!table) invalid(i, "请检查五列表头");
    if (line === "---|---|---|---|---") continue;
    const cells = line.split("|");
    if (cells.length !== 5 || cells.some(x => !x.trim())) invalid(i, "需要五个非空字段");
    const [term, when, apply, except, fail] = cells;
    count++;
    if (source === "craft" && !term.startsWith(String(count).padStart(2,"0") + "｜")) invalid(i,"工艺编号");
    if (source === "layout" && !term.startsWith(count + ". ")) invalid(i,"布局编号");
    rules.push({ source, line: i + 1, group, term, when, apply, except, fail });
  }
  if (count !== expected) invalid(lines.length - 1, "预期 " + expected + " 条，读取 " + count + " 条");
}
const groups = new Set(
  rules.filter((r) => r.source === "interaction").map((r) => r.group),
);
if (
  rules.length !== 208 || groups.size !== 13 ||
  rules.filter((r) => r.source === "craft").length !== 16
)
  throw Error("复查原规则数量");
const tokens = JSON.parse(read("assets/tokens.json")),
  css = read("assets/tokens.css");
let drift = [];
for (const [layer, values] of Object.entries(tokens)) {
  for (const [k, v] of Object.entries(values)) {
    const expected =
      typeof v === "string" && Object.hasOwn(tokens.base, v)
        ? "var(--dk-" + v + ")"
        : String(v);
    const valuesCSS = [
      ...css.matchAll(new RegExp("--dk-" + k + "\\s*:\\s*([^;}]+)", "g")),
    ].map((m) => m[1].trim());
    if (!valuesCSS.includes(expected))
      drift.push({ layer, k, expected, valuesCSS });
  }
}
const [mode, ...args] = process.argv.slice(2);
const words = args.map(w => w.trim()).filter(Boolean);
if (mode === "--find" && !words.length) {
  console.error("请提供非空关键词");
  process.exit(1);
}
if (mode !== "--all" && mode !== "--find")
  throw Error("使用 --all 或 --find 关键词");
const results =
  mode === "--all"
    ? rules
    : rules.filter((r) =>
        words.some((w) =>
          Object.values(r).join(" ").toLowerCase().includes(w.toLowerCase()),
        ),
      );
console.log(
  JSON.stringify({ groups: [...groups], tokenDrift: drift, results }, null, 2),
);
if (!results.length) console.error("未找到匹配规则");
if (drift.length || !results.length) process.exitCode = 2;
