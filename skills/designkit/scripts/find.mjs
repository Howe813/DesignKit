import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createHash } from "node:crypto";

const usage =
  "node find.mjs [--manifest FILE] [--limit 8] [--save NEW.json] 关键词 ... | --id ID";
const check = (ok, msg) => {
  if (!ok) throw Error(msg);
};
const str = (v) => typeof v === "string";
const valid = (v, keys) => v && keys.split(" ").every((k) => str(v[k]));
const list = (v, test) => Array.isArray(v) && v.every(test);
const kinds = ["官方现场", "存档", "本地原组件", "自制示例", "文档", "缺失"];
function index(rows, kind, fn) {
  const map = new Map();
  check(Array.isArray(rows), "缺失 " + kind);
  for (const [i, v] of rows.entries()) {
    check(
      fn(v) && v.id.trim() && !map.has(v.id),
      kind + " 无效或 ID 重复 " + i,
    );
    map.set(v.id, v);
  }
  return map;
}
function lookup() {
  const args = process.argv.slice(2),
    terms = [],
    options = {};
  for (let i = 0; i < args.length; i++) {
    const k = args[i];
    if (k === "--help") {
      console.log(usage);
      return;
    }
    if (!k.startsWith("--")) {
      terms.push(k);
      continue;
    }
    check(
      ["--id", "--manifest", "--limit", "--save"].includes(k) &&
        args[i + 1] &&
        !args[i + 1].startsWith("--") &&
        !Object.hasOwn(options, k),
      usage,
    );
    options[k] = args[++i];
  }
  const id = options["--id"],
    limit = Number(options["--limit"] ?? 8);
  check(
    Number.isInteger(limit) &&
      limit >= 1 &&
      limit <= 100 &&
      (id
        ? terms.length === 0
        : terms.length > 0 && terms.every((t) => t.trim())),
    usage,
  );
  const rel = "research/visual-library/manifest.json";
  const file =
    options["--manifest"] ||
    process.env.DESIGNKIT_MANIFEST ||
    (fs.existsSync(rel)
      ? rel
      : fileURLToPath(new URL("../../../" + rel, import.meta.url)));
  const manifest = fs.realpathSync(file),
    root = path.dirname(manifest);
  const raw = fs.readFileSync(manifest);
  const doc = JSON.parse(raw.toString().replace(/^\uFEFF/, ""));
  check(doc.version === 1, "仅支持 manifest v1");
  const sources = index(doc.sources, "sources", (s) =>
    valid(s, "id name url originalUrl license gap"),
  );
  const items = index(
    doc.items,
    "items",
    (v) =>
      valid(
        v,
        "id sourceId title component scene source license usage limit",
      ) &&
      sources.has(v.sourceId) &&
      kinds.includes(v.kind) &&
      list(v.actions, str) &&
      list(v.states, str) &&
      ["screenshot", "thumbnail", "interaction"].every(
        (k) => v[k] === null || str(v[k]),
      ) &&
      list(v.images, (x) => valid(x, "state path")) &&
      list(
        v.motion,
        (x) =>
          valid(x, "trigger") &&
          list(
            x.frames,
            (f) => valid(f, "path") && Number.isFinite(f.ms) && f.ms >= 0,
          ),
      ),
  );
  check(items.size, "素材库为空或还在生成");
  function asset(value, interactive = false) {
    if (!value) return null;
    if (interactive && /^https?:\/\//i.test(value)) {
      const u = new URL(value);
      if (!u.username && !u.password)
        return { url: u.href, status: "远端未验证" };
    }
    try {
      const [name] = value.split(/(?=[?#])/u, 2);
      check(!path.isAbsolute(name) && !name.includes(":"), "非法路径");
      const real = fs.realpathSync(path.resolve(root, name));
      const rel = path.relative(root, real);
      check(
        !rel.startsWith(".." + path.sep) &&
          !path.isAbsolute(rel) &&
          rel !== "..",
        "越界",
      );
      const stat = fs.statSync(real);
      check(stat.isFile() && stat.size, "空文件");
      return {
        file: real,
        url: pathToFileURL(real).href + value.slice(name.length),
        status: "仅文件存在",
      };
    } catch {
      return { path: value, status: "不可用" };
    }
  }
  const norm = (s) => s.normalize("NFKC").toLowerCase();
  const results = [];
  for (const v of items.values()) {
    const src = sources.get(v.sourceId);
    const fields = [
      v.component,
      v.scene,
      ...v.actions,
      ...v.states,
      v.title,
      v.id,
      src.name,
      ...v.motion.map((m) => m.trigger),
      v.usage,
    ].map(norm);
    const hits = terms.filter((t) => fields.some((f) => f.includes(norm(t))));
    if (id ? v.id !== id : !hits.length) continue;
    const score =
      hits.length * 10 +
      hits.filter((t) => fields.slice(0, 2).some((f) => f.includes(norm(t))))
        .length;
    results.push({ v, score, hits, src });
  }
  const output = results
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ v, src, hits }) => {
      const images = v.images.map((x) => ({
        state: x.state,
        asset: asset(x.path),
      }));
      const motion = v.motion.map((m) => {
        const frames = m.frames.map((f) => ({
          ms: f.ms,
          asset: asset(f.path),
        }));
        return {
          trigger: m.trigger,
          frames,
          sequence:
            frames.length > 1 &&
            frames.every(
              (f, i) => f.asset?.file && (!i || f.ms > frames[i - 1].ms),
            )
              ? "时间递增，尚未播放"
              : "帧不足或异常",
        };
      });
      return {
        id: v.id,
        hits,
        title: v.title,
        kind: v.kind,
        component: v.component,
        scene: v.scene,
        actions: v.actions,
        states: v.states,
        source: v.source,
        sourceId: v.sourceId,
        license: v.license,
        sourceGap: src.gap,
        limit: v.limit,
        usage: v.usage,
        screenshot: asset(v.screenshot),
        interaction: asset(v.interaction, true),
        ...(id
          ? { images, motion, origin: src }
          : {
              images: images.length,
              motion: motion.map((x) => [x.trigger, x.sequence]),
            }),
      };
    });
  const report = JSON.stringify(
    {
      manifest,
      sha256: createHash("sha256").update(raw).digest("hex"),
      total: items.size,
      matches: results.length,
      notice: "仅检索。未打开截图、未回放、未操作。",
      results: output,
    },
    null,
    2,
  );
  if (options["--save"] && results.length) {
    check(/\.json$/i.test(options["--save"]), "请指定新 JSON 文件");
    fs.writeFileSync(options["--save"], report, { flag: "wx" });
  }
  console.log(report);
  if (!results.length) process.exitCode = 2;
}
try {
  lookup();
} catch (e) {
  console.error("未能检索，禁止声称已查看。", e.message);
  process.exitCode = 1;
}
