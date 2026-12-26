import fs from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync, execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const base = fileURLToPath(new URL("../", import.meta.url));
fs.mkdirSync(join(base, "coverage"), {recursive:true});
const project = fs.mkdtempSync(join(base, "coverage", "lookup-"));
try {
  execFileSync(process.execPath, [
    join(base, "adapters/install.mjs"),
    project,
    "all",
    "--apply",
  ]);
  const library = join(project, "research/visual-library");
  fs.mkdirSync(library, { recursive: true });
  const file = join(library, "manifest.json");
  const save = (doc) => fs.writeFileSync(file, JSON.stringify(doc));
  const run = (code, args, dir = ".agents") => {
    const r = spawnSync(
      process.execPath,
      [join(project, dir, "skills/designkit/scripts/find.mjs"), ...args],
      {
        cwd: project,
        encoding: "utf8",
        env: { ...process.env, DESIGNKIT_MANIFEST: "" },
      },
    );
    assert.equal(r.status, code, r.stderr);
    if (!code) return JSON.parse(r.stdout);
  };
  const q = ["筛选", "filter"];
  run(1, q);
  fs.writeFileSync(file, "{");
  run(1, q);
  const doc = { version: 1, sources: [], items: [] };
  save(doc);
  run(1, q);
  const example = {
    id: "sample",
    sourceId: "local",
    title: "筛选订单",
    component: "Filter",
    scene: "筛选",
    actions: ["点击"],
    states: ["空"],
    kind: "自制示例",
    source: "test",
    license: "test",
    screenshot: "test.png",
    thumbnail: null,
    interaction: "test.html?case=1#filter",
    usage: "test",
    limit: "测试",
    images: [{ state: "异常", path: "../../AGENTS.md" }],
    motion: [
      {
        trigger: "测试",
        frames: [
          { ms: 0, path: "test.png" },
          { ms: 100, path: "test.png" },
        ],
      },
    ],
  };
  doc.items.push(example);
  save(doc);
  run(1, q);
  doc.sources.push({
    id: "local",
    name: "本地测试",
    url: "",
    originalUrl: "",
    license: "test",
    gap: "",
  });
  doc.items.push({
    ...example,
    id: "other",
    component: "Table",
    scene: "核对",
  });
  save(doc);
  run(2, ["no_such_item"]);
  const before = run(0, ["--id", "sample"]).results[0];
  const saved = join(project, "result.json");
  run(0, ["--id", "sample", "--save", saved]);
  run(1, ["--id", "other", "--save", saved]);
  assert.deepEqual(
    JSON.parse(fs.readFileSync(saved, "utf8")).results[0],
    before,
  );
  assert.equal(before.screenshot.status, "不可用");
  assert.equal(before.images[0].asset.status, "不可用");
  assert.match(before.motion[0].sequence, /异常/);
  fs.writeFileSync(join(library, "test.png"), "path-only");
  fs.writeFileSync(join(library, "test.html"), "path-only");
  for (const dir of [".agents", ".claude"]) {
    assert.equal(run(0, q, dir).results[0].id, "sample");
    const hit = run(0, ["--id", "sample"], dir).results[0];
    assert.match(hit.interaction.url, /test.html\?case=1#filter$/);
    assert.equal(hit.screenshot.status, "仅文件存在");
    assert.match(hit.motion[0].sequence, /尚未播放/);
  }
  doc.items.push(example);
  save(doc);
  run(1, q);
  doc.version = 2;
  save(doc);
  run(1, q);
  console.log("PASS synthetic v1 and errors, both installed roots");
  if (process.argv[2]) {
    const m = resolve(process.argv[2]);
    const actual = run(0, ["--manifest", m, ...process.argv.slice(3)]);
    console.log(
      "Explicit manifest lookup",
      actual.total,
      actual.results.map((x) => x.id),
    );
  }
} finally {
  if (
    fs.realpathSync(project) === project &&
    project.startsWith(join(base, "coverage", "lookup-"))
  )
    fs.rmSync(project, { recursive: true });
}
