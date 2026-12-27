import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Run after npm run build in a clean checkout. Only copy declared package files.
const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const staging = fs.mkdtempSync(path.join(root, ".package-"));
try {
  const files = fs.globSync(pkg.files, { cwd: root });
  for (const name of ["package.json", ...files]) {
    const target = path.join(staging, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(root, name), target);
  }
  fs.copyFileSync(
    path.join(root, "release-prep/package-readme.md"),
    path.join(staging, "README.md"),
  );
  execSync("npm pack --ignore-scripts --pack-destination ..", {
    cwd: staging,
    stdio: "inherit",
  });
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
