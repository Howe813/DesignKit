import fs from "node:fs/promises";
import { join } from "node:path";
import { exercise } from "./exercise.mjs";
const pages = {
  archive:"归档与撤销",
  ledger: "交易记录",
  projects: "创建项目",
  ai:"AI 任务审批",
  forms: "输入与反馈",
  date: "日期与文件",
  sort: "排序与轮播",
  patterns: "布局模式",
  tokens: "设计变量",
  nav: "导航与搜索",
  start: "接入指南",
};
export async function capture(cfg) {
  const { dir, handbook, session, id } = cfg,
    task = await createTaskSpace(session),
    p = task.page("p1");
  const axe = await fs.readFile(cfg.axe, "utf8");
  const result = {
    id,
    session,
    started: new Date().toISOString(),
    handbook,
    target: handbook
      ? "DesignKit"
      : new URL(cfg.url).origin + new URL(cfg.url).pathname,
    views: cfg.views,
    rows: [],
    interactions: [],
  };
  const guard = async () => {
    if (
      !(await p.evaluate(
        ({ id, url }) =>
          location.origin === new URL(url).origin && window.__dkReview === id,
        { id, url: cfg.url },
      ))
    )
      throw Error("Isolated handbook marker missing");
  };
  try {
    await p.cdp("Network.setCacheDisabled", { cacheDisabled: true });
    for (const { width, height } of cfg.views) {
      await p.cdp("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 600,
      });
      await p.cdp("Emulation.setTouchEmulationEnabled", {
        enabled: width < 1024,
      });
      await p.cdp("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "reduce" }],
      });
      for (const [route, text] of handbook
        ? Object.entries(pages)
        : [["page", cfg.expect]]) {
        const url = handbook ? cfg.url + "?page=" + route : cfg.url;
        await p.goto(url, { timeout: 20000 });
        if ((await p.evaluate(() => location.href)) !== url)
          throw Error("Unexpected redirect. Supply final URL.");
        if (handbook) await guard();
        await p.waitForFunction(
          ({ selector, text }) => {
            const el = document.querySelector(selector);
            return (
              !!el &&
              el.getClientRects().length > 0 &&
              el.innerText.includes(text) &&
              getComputedStyle(el).visibility === "visible"
            );
          },
          { selector: handbook ? "main h1" : cfg.ready, text },
          { timeout: 10000 },
        );
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images]
              .filter((x) => x.loading !== "lazy")
              .map((x) => x.decode().catch(() => {})),
          );
        });
        if (!(await p.evaluate(() => !!window.axe)))
          await p.evaluate(axe + ";void 0");
        for (const theme of handbook ? ["light", "dark"] : ["current"]) {
          if (
            handbook &&
            (await p.evaluate(() => document.documentElement.dataset.theme)) !==
              theme
          ) {
            await p.snapshot();
            await guard();
            await p.click(
              'button[aria-label="' +
                (theme === "dark" ? "深" : "浅") +
                '色模式"]',
            );
            await p.waitForFunction(
              (x) => document.documentElement.dataset.theme === x,
              theme,
            );
          }
          const row = await p.evaluate(async () => {
            await new Promise((done) =>
              requestAnimationFrame(() => requestAnimationFrame(done)),
            );
            const a = await window.axe.run({
              runOnly: [
                "color-contrast",
                "label",
                "button-name",
                "aria-valid-attr-value",
                "aria-required-children",
                "aria-required-parent",
                "aria-allowed-attr",
                "aria-hidden-focus",
              ],
            });
            const els = [
              ...document.querySelectorAll(
                "button,a[href],input,select,summary,textarea,[role=button]",
              ),
            ].filter(
              (x) =>
                x.offsetWidth &&
                x.offsetHeight &&
                getComputedStyle(x).visibility !== "hidden",
            );
            const w = document.documentElement.clientWidth;
            return {
              width: innerWidth,
              height: innerHeight,
              overflow:
                Math.max(
                  document.body.scrollWidth,
                  document.documentElement.scrollWidth,
                ) - w,
              small: els
                .filter((x) => x.offsetHeight < 44 || x.offsetWidth < 44)
                .map((x) => [x.tagName, x.offsetWidth, x.offsetHeight]),
              failedImages: [...document.images].filter(
                (x) => x.complete && !x.naturalWidth,
              ).length,
              violations: a.violations.map((v) => ({
                rule: v.id,
                targets: v.nodes.map((n) => n.target),
              })),
              incomplete: a.incomplete.map((v) => ({
                rule: v.id,
                count: v.nodes.length,
                nodes: v.nodes.map((n) => {
                  const el =
                    n.target.length === 1 && typeof n.target[0] === "string"
                      ? document.querySelector(n.target[0])
                      : null;
                  const layers = [];
                  for (let x = el; x; x = x.parentElement) {
                    const s = getComputedStyle(x);
                    if (s.backgroundColor !== "rgba(0, 0, 0, 0)")
                      layers.push(s.backgroundColor);
                  }
                  return {
                    target: n.target,
                    reason: n.failureSummary,
                    reviewRect: window.__dkReview && el ? el.getBoundingClientRect().toJSON() : null,
                    foreground: el ? getComputedStyle(el).color : null,
                    layers,
                  };
                }),
              })),
            };
          });
          const stem = [route, width + "x" + height, theme].join("-");
          const files = [stem + ".png", stem + "-gray.png"];
          const failures = [];
          if (row.width !== width || row.height !== height)
            failures.push("viewport mismatch");
          if (row.overflow > 0)
            failures.push("overflow " + row.overflow + "px");
          if (row.failedImages) failures.push("broken images");
          if (row.small.length) failures.push("target under 44px");
          if (row.violations.length) failures.push("axe violations");
          await p.screenshot({ path: join(dir, files[0]) });
          await p.cdp("Emulation.setEmulatedVisionDeficiency", {
            type: "achromatopsia",
          });
          try {
            await p.screenshot({ path: join(dir, files[1]) });
          } finally {
            await p.cdp("Emulation.setEmulatedVisionDeficiency", {
              type: "none",
            });
          }
          if ((await p.evaluate(() => location.href)) !== url)
            throw Error("Page changed during capture");
          result.rows.push({ ...row, route, theme, files, failures });
        }
        if(handbook&&route==="archive") await exerciseArchive(p,cfg,guard,result.interactions,width)
      }
    }
    if (handbook) {
      await p.cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
      await exercise(p, cfg, guard, result.interactions);
    }
  } catch (err) {
    if (/takeover|user.control|hand.?off|delegated/i.test(err.message))
      throw err;
    result.error = err.message;
  }
  result.finished = new Date().toISOString();
  await fs.writeFile(
    join(dir, "report.json"),
    JSON.stringify(result, null, 2),
    { flag: "wx" },
  );
}

export async function exerciseArchive(p, cfg, guard, res, width) {
  await guard();
  await p.snapshot();
  await p.click('text="归档"');
  await p.waitForFunction(() => document.body.innerText.includes("报告已归档"));
  await p.screenshot({ path: cfg.dir + "/archived-" + width + ".png" });
  const ok = await p.evaluate(
    () =>
      document.querySelector(".dk-toast")?.getAnimations().length === 0 &&
      document.documentElement.scrollWidth <= innerWidth,
  );
  await p.snapshot();
  await p.click('text="撤销"');
  await p.waitForFunction(
    () =>
      document.body.innerText.includes("收件箱") &&
      !document.querySelector(".dk-toast"),
  );
  res.push({
    label: "归档减动、撤销与焦点 " + width,
    ok:
      ok &&
      (await p.evaluate(() => document.activeElement.innerText === "归档")),
  });
  await p.snapshot();
  await p.click('text="归档"');
  await p.snapshot();
  await p.click('loc=role:button[name="关闭通知"]');
  await p.snapshot();
  await p.click('text="恢复到收件箱"');
  res.push({
    label: "关闭通知后仍可恢复 " + width,
    ok: await p.evaluate(
      () =>
        document.body.innerText.includes("收件箱") &&
        !document.querySelector(".dk-toast"),
    ),
  });
}
