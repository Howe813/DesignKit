import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { catalog } from "./catalog.mjs";
import { integrate } from "./integrate.mjs";

const root = path.dirname(import.meta.dirname);
const files = new Map();
const list = (prefix, names) =>
  names
    .split(/\s+/)
    .filter(Boolean)
    .map((n) => prefix + n);
const paths = [
  ...list(
    "",
    "AGENTS.md CLAUDE.md DESIGN.md README.md index.html native.html package.json package-lock.json tsconfig.json vite.config.js",
  ),
  ...list("docs/", "env.d.ts examples.ts main.tsx site.css"),
  ...list("src/", "index.tsx styles.css"),
  ...list("tokens/", "tokens.json tokens.css"),
  ...list(
    "scripts/",
    "tokens.mjs consumer.mjs test-approval.mjs verify.mjs review-contrast.mjs",
  ),
  ...list(
    "adapters/",
    "README.md test.mjs test-library.mjs install.mjs check-codex.mjs",
  ),
  ...list(
    "skills/designkit/",
    "SKILL.md agents/openai.yaml assets/decision.md assets/review.md scripts/capture.mjs scripts/replay.mjs scripts/find.mjs",
  ),
  ...list(
    "skills/designkit/references/",
    "blur.md craft.md interaction.md layout.md observe.md patterns.md product.md review.md systems.md",
  ),
  ...list(
    "skills/designkit/scripts/live/",
    "README.md package.json capture.mjs exercise.mjs live.mjs server.mjs",
  ),
  ...list(
    "release-prep/",
    "README.md CONTRIBUTING.md RIGHTS.md stage.mjs catalog.mjs build-library.mjs archive.py verify.mjs package.json package-lock.json integrate.mjs Archive.tsx preview.tsx archive-check.mjs",
  ),
  ...list(
    "research/visual-library/",
    "manifest.schema.json index.html library.css library.js",
  ),
];
function read(file) {
  let p = root;
  for (const part of file.split("/")) {
    p = path.join(p, part);
    assert(!fs.lstatSync(p).isSymbolicLink(), file + " link");
    if (p !== path.join(root, file))
      assert(!fs.existsSync(path.join(p, ".git")), file + " nested repo");
  }
  const s = fs.lstatSync(p);
  assert(s.size > 0 && s.isFile() && s.nlink === 1 && s.size < 2e6, file);
  return new TextDecoder("utf8", { fatal: true })
    .decode(fs.readFileSync(p))
    .replaceAll("\r\n", "\n");
}
function scan(file, s) {
  const checks = [
    /\x00|[A-Za-z]:[\\/]+(?:users|program files|windows|home|temp)\b|\/(?:Users|home|private|tmp|root|mnt)\/|file:\/\/\//i,
    /-----BEGIN [\w ]*PRIVATE KEY|gh[pousr]_[\w]{20,}|github_pat_\w+|AKIA[A-Z0-9]{16}|sk-[\w-]{20,}|AIza[\w-]{30,}|xox[baprs]-[\w-]{10,}/,
    /https?:\/\/[^\s/]+@|[?&](?:token|signature|auth|key)=|(?:password|api[_-]?key|secret|access_token|cookie|authorization)["']?\s*[:=]\s*["'][^"'\s]{6}|bearer\s+[\w.-]{10,}/i,
    /data:[^,]{0,80};base64,|orca_session_id[:]|"(?:role|speaker)"\s*:\s*"(user|assistant|system)"|<\|im_start\|>/i,
  ];
  checks.forEach((r, i) => assert(!r.test(s), file + " blocked by rule " + i));
  if (file.endsWith("package-lock.json")) {
    for (const [key, v] of Object.entries(JSON.parse(s).packages)) {
      if (!key) continue;
      assert(
        /^https:\/\/registry\.(npmmirror\.com|npmjs\.org)\/[^?#]+\.tgz$/.test(
          v.resolved,
        ) && v.integrity?.startsWith("sha512-"),
        key,
      );
      assert(
        ["MIT", "ISC", "Apache-2.0", "MPL-2.0", "BSD-3-Clause"].includes(
          v.license,
        ),
        key + " license",
      );
    }
  }
}
const pretty = (v) => JSON.stringify(v, null, 2) + "\n";
for (const file of paths) {
  let s = read(file);
  // The research viewer also supports a private file-protocol preload.
  // The release uses the same-origin JSON generated from the curated catalog.
  if (file === "research/visual-library/index.html") {
    s = s
      .replace(
        /<script\s+src=["'](?:\.\/)?manifest\.local\.js["']><\/script>/g,
        "",
      )
      .replace(
        /<a href="interactions\.html" id="twenty">[^<]*<\/a>/,
        '<a href="../">组件手册</a>',
      );
    assert(
      !s.includes("interactions.html") && s.includes('href="../"'),
      "Unexpected viewer links",
    );
    assert(
      !s.includes("manifest.local"),
      "Private viewer preload must stay out of the release",
    );
  }
  if (file === "research/visual-library/library.js") {
    s = s
      .replace(/window\.localCatalog\s*\|\|\s*/g, "")
      .replace(/^ if\(item\.(extra|doc)\).*\n/gm, "")
      .replace(
        /^ if\(item\.privatePreview\).*?else if\(!acts\.length\)/m,
        " if(!acts.length)",
      )
      .replace("x.privatePreview?'本机预览':", "")
      .replace(
        "if(location.protocol!=='file:')f.setAttribute",
        "f.setAttribute",
      );
    assert(
      !/privatePreview|item\.extra|item\.archive|localCatalog/.test(s),
      "Unexpected local viewer branch",
    );
  }
  if (file === "README.md") {
    s = s.replace("此前的 1.0.0 安装包保留供旧项目使用。", "");
    if (!s.includes("docs/workflows.tsx"))
      s +=
        "\n## 页面模板与设计参考库\n\n构建并启动预览，进入「接入指南」切换四种模板。源码入口 docs/workflows.tsx 导出 Workflow。侧栏或手机目录的「设计参考库」提供检索和归档试用。离线图帧生成见下方交付说明。\n";
    s = s
      .replace(/Ego 实测方法与局限见 evidence\/README.md。/g, "")
      .replace(/## 源码工作区索引[\s\S]*?(?=\n## |$)/, "");
    if (!s.includes("release-prep/README.md"))
      s +=
        "\n[离线检索与验收](release-prep/README.md) · [贡献与迁移](release-prep/CONTRIBUTING.md) · [权利清单](release-prep/RIGHTS.md)\n";
  }
  if (file.endsWith(".md") || file === "docs/main.tsx") {
    s = s
      .replace(
        /[A-Za-z]:\/Users\/[^/\n]+\/Desktop\/DesignKit\//gi,
        "../DesignKit/",
      )
      .replaceAll("/" + "path/to/howeg-", "../DesignKit/howeg-")
      .replaceAll(
        "import('file:" + "///" + "project/.agents/skills/designkit/scripts/",
        "import('./.agents/skills/designkit/scripts/",
      )
      .replaceAll("'/" + "project/", "'./")
      .replace("readFile('./evidence/item.json'", "readFile('./item.json'")
      .replace("node coverage/check.mjs\n", "");
  }
  if (file === "adapters/README.md") {
    s = s
      .replace("或解压后的 designkit-project.zip 根目录", "")
      .replace(
        /解压包包含完整 Skill[\s\S]*?(?=2026-12-26 在 Ego)/,
        "技能安装不携带研究素材。按 [离线检索与验收](../release-prep/README.md) 生成自制示例后，运行 node adapters/test-library.mjs site/library/manifest.json Dialog。\n\n",
      );
    assert(!/coverage\/observe|adapters\/package\.py/.test(s));
  }
  if (
    file === "adapters/test-library.mjs" &&
    !s.includes('mkdirSync(join(base, "coverage"')
  )
    s = s.replace(
      "const project = fs.mkdtempSync",
      'fs.mkdirSync(join(base, "coverage"), {recursive:true});\nconst project = fs.mkdtempSync',
    );
  if (file === "package.json") {
    const pkg = JSON.parse(s);
    assert(pkg.private === true);
    delete pkg.scripts["verify:archive"];
    assert(
      !pkg.scripts.postbuild ||
        pkg.scripts.postbuild === "node release-prep/build-library.mjs",
    );
    pkg.scripts.postbuild = "node release-prep/build-library.mjs";
    s = pretty(pkg);
  }
  if (file === "scripts/consumer.mjs" && !s.includes('mkdirSync("evidence/ai"'))
    s = s.replace(
      'fs.writeFileSync("evidence/ai/',
      'fs.mkdirSync("evidence/ai", { recursive: true });\nfs.writeFileSync("evidence/ai/',
    );
  if (
    file === "adapters/test.mjs" &&
    !s.includes('mkdirSync(join(root, "coverage"')
  )
    s = s.replace(
      "const temp = fs.mkdtempSync",
      'fs.mkdirSync(join(root, "coverage"), {recursive:true});\nconst temp = fs.mkdtempSync',
    );
  files.set(file, s);
}
integrate(files, read);
files.set("research/visual-library/tokens.css", files.get("tokens/tokens.css"));
files.set("research/visual-library/manifest.json", pretty(catalog()));
files.set(
  ".gitignore",
  `node_modules/
dist/
site/
coverage/
evidence/
.consumer-*/
*.tgz
.env*
*.zip
*.har
*.log
research/*
!research/visual-library/
research/visual-library/*
!research/visual-library/manifest.json
!research/visual-library/manifest.schema.json
!research/visual-library/library.css
!research/visual-library/library.js
!research/visual-library/index.html
!research/visual-library/tokens.css
`,
);
for (const [file, s] of files) {
  scan(file, s);
  if (file.endsWith(".md"))
    for (const [, ref] of s.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|#)/.test(ref)) continue;
      assert(
        files.has(path.posix.join(path.posix.dirname(file), ref.split("#")[0])),
        file + " -> " + ref,
      );
    }
}
const hashes = Object.fromEntries(
  [...files].map(([k, v]) => [k, createHash("sha256").update(v).digest("hex")]),
);
const target = fs.mkdtempSync(path.join(os.tmpdir(), "designkit-review-"));
for (const [k, v] of files) {
  const dest = path.join(target, k);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, v, { flag: "wx" });
}
fs.writeFileSync(
  path.join(target, "release-prep/inventory.json"),
  pretty(hashes),
  { flag: "wx" },
);
console.log(target);
