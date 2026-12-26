import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium } from "playwright-core";
import { catalog } from "./catalog.mjs";
import { replay } from "../skills/designkit/scripts/replay.mjs";
import path from "node:path";

process.chdir(path.dirname(import.meta.dirname));
const read = (p) => fs.readFileSync(p, "utf8");
const db = catalog(true),
  digest = (b) => createHash("sha256").update(b).digest("hex");
for (const [file, hash] of Object.entries(
  JSON.parse(read("release-prep/inventory.json")),
)) {
  assert.equal(
    digest(read(file).replaceAll("\r\n", "\n")),
    hash,
    "source drift " + file,
  );
}
const src = "research/visual-library/",
  lib = "site/library/";
assert.deepEqual(JSON.parse(read(src + "manifest.json")), catalog());
const find = (file, ...args) =>
  JSON.parse(
    execFileSync(
      process.execPath,
      ["skills/designkit/scripts/find.mjs", "--manifest", file, ...args],
      { encoding: "utf8" },
    ),
  );
assert.equal(find(src + "manifest.json", "轮播").results[0].id, "dk-sort");
assert(fs.existsSync("site/index.html"), "npm run build first");
assert.deepEqual(
  JSON.parse(read(lib + "manifest.json")),
  db,
  "Rebuild before recording",
);
fs.mkdirSync("evidence", { recursive: true });
const out = fs.mkdtempSync("evidence/release-");
console.log(out);
const server = await preview({
  build: { outDir: "site" },
  preview: { host: "127.0.0.1", port: 0, open: false },
});
const base = "http://127.0.0.1:" + server.httpServer.address().port;
let browser;
const errors = [],
  checks = [];
try {
  browser = await chromium.launch({
    channel: process.env.DK_BROWSER || "chrome",
  });
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: width < 1000,
      locale: "zh-CN",
      colorScheme: "light",
      reducedMotion: "no-preference",
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.route("**/*", (route) => {
      if (new URL(route.request().url()).origin === base)
        return route.continue();
      errors.push("external request");
      return route.abort();
    });
    async function check(label) {
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      checks.push({ label, width, height, overflow });
      if (overflow > 0) errors.push(label + " @" + width + " +" + overflow);
    }
    async function shot(label) {
      await page.screenshot({ path: out + "/" + width + "-" + label + ".png" });
      const style = await page.addStyleTag({
        content: "html{filter:grayscale(1)}",
      });
      await page.screenshot({
        path: out + "/" + width + "-" + label + "-gray.png",
      });
      await style.evaluate((e) => e.remove());
    }
    if (width === 1440) {
      await page.goto(base + "/library/");
      await page.locator("#list .result").first().waitFor();
      assert.equal(
        await page.locator("#list .result").count(),
        db.items.length,
      );
      await check("no-media");
      for (const a of await page
        .locator("header a")
        .evaluateAll((links) => links.map((a) => a.href))) {
        assert.equal(new URL(a).origin, base);
        assert(!a.includes("interactions.html"));
        assert.equal((await page.request.get(a)).status(), 200);
      }
      assert.equal(await page.locator('header a[href="../"]').count(), 1);
    }
    for (const item of db.items) {
      await page.goto(new URL(item.source, base + "/library/").href);
      await page
        .getByRole("heading", { name: item.title, exact: true, level: 1 })
        .waitFor();
      await page.evaluate(() => document.fonts.ready);
      await check(item.id);
      const file = item.id + "-" + width + ".png";
      await page.screenshot({ path: lib + file });
      item.images.push({ state: width + "px", path: file });
      item.screenshot ??= file;
      item.thumbnail ??= file;
      if (item.id === "dk-ledger") await shot("ledger");
      if (["dk-projects", "dk-archive"].includes(item.id)) {
        const archive = item.id === "dk-archive";
        await page
          .getByRole("button", {
            name: archive ? "归档" : "新建项目",
            exact: true,
          })
          .click();
        const dialog = archive
          ? page.locator(".dk-toast")
          : page.getByRole("dialog");
        await dialog.waitFor();
        if (width === 768) {
          const frames = [],
            hashes = new Set();
          const duration = await dialog.evaluate((el) => {
            const a = el.getAnimations()[0];
            a.pause();
            return a.effect.getTiming().duration;
          });
          for (let i = 0; i <= 6; i++) {
            const ms = Math.round((duration * i) / 6),
              file = item.id + "-" + ms + ".png";
            await dialog.evaluate((el, t) => {
              el.getAnimations()[0].currentTime = t;
            }, ms);
            hashes.add(digest(await page.screenshot({ path: lib + file })));
            frames.push({ ms, path: file });
          }
          assert(hashes.size >= 4, "static frames");
          item.motion.push({
            trigger: item.title + " · CSS 时间轴采样",
            frames,
          });
        }
        await page
          .getByRole("button", { name: archive ? "撤销" : "取消", exact: true })
          .click();
        await dialog.waitFor({ state: "hidden" });
        if (archive) await page.getByText("收件箱", { exact: false }).waitFor();
      }
      if (item.id === "dk-start") {
        for (const href of await page
          .locator("main a")
          .evaluateAll((nodes) => nodes.map((a) => a.href))) {
          if (href.startsWith("data:")) continue;
          assert.equal(new URL(href).origin, base);
          assert.equal((await page.request.get(href)).status(), 200);
        }
        const menu = page.getByRole("button", { name: "目录", exact: true });
        if (await menu.isVisible()) await menu.click();
        await page
          .getByRole("link", { name: "设计参考库", exact: true })
          .click();
        await page.locator("#list .result").first().waitFor();
        assert.equal(new URL(page.url()).pathname, "/library/");
        await check("handbook-library");
      }
    }
    await page.goto(base + "/native.html");
    await page.locator("form").waitFor();
    await check("native");
    await page.close();
  }
  fs.writeFileSync(lib + "manifest.json", JSON.stringify(db, null, 2));
  const viewer = await browser.newPage();
  for (const key of ["dk-projects", "dk-archive"]) {
    const result = find(lib + "manifest.json", "--id", key);
    for (const rate of [1, 0.25])
      assert.equal((await replay(viewer, result, 0, rate)).shown.length, 7);
  }
  await viewer.close();
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: width < 1000,
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.goto(base + "/library/");
    await page.locator("#list .result").first().waitFor();
    await page.locator('[data-key="dk-archive"]').click();
    await page.getByRole("button", { name: "试用", exact: true }).click();
    const demo = page.frameLocator("#focus iframe");
    await demo.getByRole("button", { name: "归档", exact: true }).click();
    await demo.getByRole("button", { name: "撤销", exact: true }).click();
    await demo.getByText("收件箱", { exact: false }).waitFor();
    if (width < 701)
      await page.getByRole("button", { name: "返回列表" }).click();
    await page.locator("#search").fill("Dialog");
    await page.locator('[data-key="dk-projects"]').click();
    await page.locator("#focus img").evaluate((img) => img.decode());
    await page.screenshot({ path: out + "/" + width + "-library.png" });
    await page.getByRole("button", { name: "回放", exact: true }).click();
    await page.getByRole("button", { name: "原速" }).click();
    await page.getByText("7 / 7", { exact: false }).waitFor();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    checks.push({ width, height, label: "library", overflow });
    if (overflow > 0) errors.push("library " + width);
    await page.close();
  }
  console.log(checks.length, "checks", errors);
  assert.deepEqual(errors, []);
} finally {
  fs.writeFileSync(
    out + "/checks.json",
    JSON.stringify({ checks, errors }, null, 2),
  );
  await browser?.close();
  await server.close();
}
