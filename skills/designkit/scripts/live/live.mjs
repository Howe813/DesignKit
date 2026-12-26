#!/usr/bin/env node
import { parseArgs } from "node:util";
import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";
import { serve } from "./server.mjs";

const { values: v } = parseArgs({
  options: {
    ...Object.fromEntries(
      ["url", "ready", "expect", "out", "viewports", "session", "handbook"].map(
        (k) => [k, { type: "string" }],
      ),
    ),
    help: { type: "boolean" },
  },
});
if (v.help) {
  console.log(
    "designkit-review (--url http://127.0.0.1:5173/ --expect 页面标题 [--ready main] | --handbook ./site) [--viewports 1440x900,768x1024,390x844] [--session review] [--out ./evidence/live]",
  );
  process.exit(0);
}
if (
  Boolean(v.url) === Boolean(v.handbook) ||
  (v.url && !v.expect?.trim()) ||
  (v.handbook && (v.ready || v.expect))
)
  throw Error(
    "Choose a URL with expected text OR a local DesignKit handbook. See --help.",
  );
if (v.url) {
  const target = new URL(v.url);
  if (
    !["https:", "http:"].includes(target.protocol) ||
    target.username ||
    target.password
  )
    throw Error("Expected an HTTP(S) URL without credentials");
}
const views = (v.viewports ?? "1440x900,768x1024,390x844")
  .split(",")
  .map((s) => {
    if (!/^\d{3,4}x\d{3,4}$/.test(s)) throw Error("Invalid viewport " + s);
    const [width, height] = s.split("x").map(Number);
    if (Math.max(width, height) > 4096) throw Error("Viewport exceeds 4096");
    return { width, height };
  });
if (new Set(views.map((x) => x.width + "x" + x.height)).size !== views.length)
  throw Error("Duplicate viewport");
const id = randomUUID(),
  session = (v.session || "DesignKit") + "-" + id;
const root = path.resolve(v.out || "evidence/live");
const dir = path.join(
  root,
  new Date().toISOString().replace(/[:.]/g, "-") + "-" + id,
);
fs.mkdirSync(root, { recursive: true });
fs.mkdirSync(dir);
console.log("Evidence", dir);
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
function ego(...args) {
  return new Promise((resolve, reject) => {
    const child = spawn("ego-browser", args, {
      shell: false,
      windowsHide: true,
      stdio: ["ignore", "pipe", "inherit"],
    });
    let output = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (output += chunk));
    child.on("error", reject);
    child.on("close", (status) => {
      if (args[0] !== "skill" || status !== 0) console.log(output.trim());
      if (
        status !== 0 ||
        (args[0] === "nodejs" && output.includes("user_control"))
      )
        reject(Error("Ego interrupted, check session " + session));
      else resolve(output);
    });
  });
}
if (!(await ego("skill")).includes("[ego-browser:skill] end of guide"))
  throw Error("Unexpected Ego version");
const server = v.handbook ? await serve(v.handbook, id) : null;
try {
  const config = {
    id,
    session,
    dir,
    axe,
    views,
    url: server?.url || new URL(v.url).href,
    handbook: !!server,
    ready: v.ready || "body",
    expect: v.expect,
  };
  const mod = new URL("./capture.mjs", import.meta.url).href.replaceAll(
    "'",
    "%27",
  );
  const data = Buffer.from(JSON.stringify(config)).toString("base64");
  await ego(
    "nodejs",
    "-e",
    "await (await import('" +
      mod +
      "')).capture(JSON.parse(Buffer.from('" +
      data +
      "','base64').toString()))",
  );
  const report = JSON.parse(
    fs.readFileSync(path.join(dir, "report.json"), "utf8"),
  );
  if (report.id !== id || report.session !== session)
    throw Error("Unexpected run ID");
  await ego(
    "nodejs",
    "-e",
    "const s=await useTaskSpace(Buffer.from('" +
      Buffer.from(session).toString("base64") +
      "','base64').toString());await s.finish({keep:[]})",
  );
  if (report.error) throw Error(report.error);
  const expected = views.length * (server ? 22 : 1);
  if (
    report.rows.length !== expected ||
    (server && report.interactions.length !== 40+2*views.length)
  )
    throw Error("Incomplete run");
  for (const r of report.rows)
    for (const file of r.files) {
      const buf = fs.readFileSync(path.join(dir, file));
      if (
        buf.toString("ascii", 1, 4) !== "PNG" ||
        buf.readUInt32BE(16) !== r.width ||
        buf.readUInt32BE(20) !== r.height
      )
        throw Error("Missing or wrong-sized screenshot " + file);
    }
  const pending = report.rows.filter((r) => r.incomplete.length);
  if (pending.length)
    console.warn(
      "Manual axe review required for",
      pending.length,
      "samples. See report.json incomplete.",
    );
  const bad = report.rows.filter((r) => r.failures.length);
  const failed = report.interactions.filter((r) => !r.ok);
  console.log(
    "Live samples",
    report.rows.length,
    "interaction checks",
    report.interactions.length,
  );
  if (bad.length || failed.length) {
    console.error(
      bad.map((r) => [r.files[0], r.failures]),
      failed,
    );
    process.exitCode = 1;
  } else
    console.log(
      "Live checks complete. Review incomplete items and both screenshot sets manually.",
    );
} finally {
  server?.close();
}
