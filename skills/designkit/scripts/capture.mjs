// Pass a dedicated Ego Page already showing the authorized route.
import { mkdir, writeFile } from "node:fs/promises";
import { join, isAbsolute } from "node:path";
export async function capture(page, output, ready) {
  if (!isAbsolute(output) || typeof ready !== "function")
    throw Error("Use an absolute new directory and a ready predicate");
  await mkdir(output);
  const observations = [];
  try {
    for (const [width, height] of [
      [1440, 900],
      [768, 1024],
      [390, 844],
      [320, 800],
    ]) {
      await page.cdp("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await page.waitForFunction(ready, undefined, { timeout: 15000 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images]
            .filter((x) => x.loading !== "lazy")
            .map((x) => x.decode().catch(() => {})),
        );
        await new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done)),
        );
      });
      const metrics = await page.evaluate(() => ({
        width: innerWidth,
        height: innerHeight,
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
        heading: document.querySelector("h1")?.innerText,
        failedImages: [...document.images].filter(
          (x) => x.complete && !x.naturalWidth,
        ).length,
      }));
      if (metrics.width !== width || metrics.height !== height)
        throw Error("Viewport mismatch " + JSON.stringify(metrics));
      await page.screenshot({ path: join(output, width + ".png") });
      const id = "designkit-temporary-grayscale";
      await page.evaluate((id) => {
        if (document.getElementById(id))
          throw Error("Review style already exists");
        const s = document.createElement("style");
        s.id = id;
        s.textContent = "html {filter: grayscale(1) !important}";
        document.head.append(s);
      }, id);
      try {
        await page.waitForFunction(
          () =>
            getComputedStyle(document.documentElement).filter.includes(
              "grayscale(1)",
            ),
          undefined,
          { timeout: 3000 },
        );
        await page.screenshot({ path: join(output, width + "-gray.png") });
      } finally {
        await page.evaluate((id) => document.getElementById(id)?.remove(), id);
      }
      observations.push(metrics);
    }
    await writeFile(
      join(output, "metrics.json"),
      JSON.stringify(observations, null, 2),
      { flag: "wx" },
    );
    return observations;
  } finally {
    await page.cdp("Emulation.clearDeviceMetricsOverride");
  }
}
