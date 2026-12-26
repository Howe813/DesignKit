import fs from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("../", import.meta.url));
fs.mkdirSync(join(root, "coverage"), {recursive:true});
const temp = fs.mkdtempSync(join(root, "coverage", "install-"));
function run(dir, tool, apply = true, ok = true) {
  const r = spawnSync(
    process.execPath,
    [
      join(root, "adapters", "install.mjs"),
      dir,
      tool,
      ...(apply ? ["--apply"] : []),
    ],
    { encoding: "utf8" },
  );
  assert.equal(r.status === 0, ok, r.stderr);
  return r.stdout + r.stderr;
}
try {
  for (const tool of ["codex", "muse", "antigravity", "claude", "all"]) {
    const dir = join(temp, tool + " 示例");
    fs.mkdirSync(dir);
    assert.match(run(dir, tool, false), /planned/);
    assert.deepEqual(fs.readdirSync(dir), []);
    run(dir, tool);
    assert.match(run(dir, tool), / 0 created/);
    for (const prefix of [".agents", ".claude"]) {
      const folder = join(dir, prefix, "skills", "designkit");
      const expected =
        tool === "all" || (tool === "claude") === (prefix === ".claude");
      assert.equal(fs.existsSync(folder), expected);
      if (!expected) continue;
      assert.equal(
        fs.readFileSync(join(folder, "SKILL.md"), "utf8"),
        fs.readFileSync(join(root, "skills/designkit/SKILL.md"), "utf8"),
      );
      for (const ext of ["json", "css"])
        assert.deepEqual(
          fs.readFileSync(join(folder, "assets/tokens." + ext)),
          fs.readFileSync(join(root, "tokens/tokens." + ext)),
        );
      assert.match(
        fs.readFileSync(
          join(dir, prefix === ".agents" ? "AGENTS.md" : "CLAUDE.md"),
          "utf8",
        ),
        new RegExp(prefix + "/skills/designkit/SKILL.md"),
      );
    }
    console.log(tool, "preview, install, targets, snapshot and rerun passed");
  }
  const existing = join(temp, "existing");
  fs.mkdirSync(existing);
  const docs = ["DESIGN.md", "CLAUDE.md", "AGENTS.md"];
  for (const doc of docs) fs.writeFileSync(join(existing, doc), "keep");
  assert.match(run(existing, "claude"), /PRESERVE/);
  for (const doc of docs)
    assert.equal(fs.readFileSync(join(existing, doc), "utf8"), "keep");
  const file = join(existing, ".claude/skills/designkit/SKILL.md");
  fs.writeFileSync(file, "modified");
  assert.match(run(existing, "all", true, false), /Skill conflict/);
  assert.equal(fs.readFileSync(file, "utf8"), "modified");
  assert(!fs.existsSync(join(existing, ".agents")));
  fs.symlinkSync(
    join(temp, "existing"),
    join(existing, ".agents"),
    process.platform === "win32" ? "junction" : "dir",
  );
  assert.match(run(existing, "codex", true, false), /Unsafe parent/);
  fs.unlinkSync(join(existing, ".agents"));
  console.log(
    "existing instructions, conflict preflight and unsafe directory passed",
  );
} finally {
  if (
    fs.realpathSync(temp) === temp &&
    temp.startsWith(join(root, "coverage", "install-"))
  )
    fs.rmSync(temp, { recursive: true });
}
