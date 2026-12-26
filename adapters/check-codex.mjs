// Local discovery only. No model request or changes to user settings.
import fs from "node:fs";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import path from "node:path";
import assert from "node:assert/strict";
const base = fileURLToPath(new URL("../", import.meta.url));
const temp = fs.mkdtempSync(path.join(base, "coverage", "codex-"));
const cwd = path.join(temp, "project");
const home = path.join(temp, "home");
fs.mkdirSync(cwd);
fs.mkdirSync(home);
try {
  execFileSync(process.execPath, [
    path.join(base, "adapters/install.mjs"),
    cwd,
    "codex",
    "--apply",
  ]);
  const cmd = process.argv[2]
    ? [process.execPath, path.resolve(process.argv[2])]
    : ["codex"];
  const p = spawn(cmd[0], [...cmd.slice(1), "app-server"], {
    cwd,
    env: { ...process.env, CODEX_HOME: home },
    stdio: ["pipe", "pipe", "ignore"],
  });
  const send = (data) => p.stdin.write(JSON.stringify(data) + "\n");
  const exited = new Promise((resolve, reject) => {
    p.on("exit", resolve);
    p.on("error", reject);
  });
  const timer = setTimeout(() => p.stdin.end(), 15000);
  try {
    send({
      method: "initialize",
      id: 1,
      params: { clientInfo: { name: "designkit_check", version: "1.0" } },
    });
    let found = false;
    for await (const line of createInterface({ input: p.stdout })) {
      const msg = JSON.parse(line);
      if (msg.error) throw Error(msg.error.message);
      if (msg.id === 1) {
        send({ method: "initialized", params: {} });
        send({
          method: "skills/list",
          id: 2,
          params: { cwds: [cwd], forceReload: true },
        });
      }
      if (msg.id === 2) {
        const skill = msg.result.data
          .flatMap((d) => d.skills)
          .find((s) => s.name === "designkit" && s.scope === "repo");
        assert(skill, "Repo skill missing");
        assert.equal(skill.enabled, true);
        assert.equal(
          path.relative(cwd, skill.path),
          path.join(".agents", "skills", "designkit", "SKILL.md"),
        );
        console.log(
          skill.name,
          skill.scope,
          skill.enabled,
          path.relative(cwd, skill.path),
        );
        found = true;
        break;
      }
    }
    assert(found);
  } finally {
    clearTimeout(timer);
    p.stdin.end();
    await exited;
  }
} finally {
  if (
    fs.realpathSync(temp) === temp &&
    temp.startsWith(path.join(base, "coverage", "codex-"))
  )
    fs.rmSync(temp, { recursive: true, maxRetries: 3 });
}
