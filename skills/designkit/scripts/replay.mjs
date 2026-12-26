// Dedicated Ego tab only. Pass the JSON produced by find.mjs --id.
import { readFile, realpath } from "node:fs/promises";
import { relative, isAbsolute, dirname, sep, extname } from "node:path";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
export async function replay(page, result, index = 0, rate = 1) {
  const { manifest, sha256, results } = result;
  const raw = await readFile(manifest);
  if (createHash("sha256").update(raw).digest("hex") !== sha256)
    throw Error("清单有变，请重新检索");
  const item = JSON.parse(raw.toString().replace(/^\uFEFF/, "")).items.find(
    (x) => x.id === results[0]?.id,
  );
  const m = item?.motion[index];
  if (
    results.length !== 1 ||
    !m ||
    m.frames.length < 2 ||
    m.frames.length > 150 ||
    !Number.isFinite(rate) ||
    rate < 0.1 ||
    rate > 2
  )
    throw Error("选择单项及有效帧组");
  const root = dirname(await realpath(manifest));
  let last = -1;
  const frames = [];
  for (const f of m.frames) {
    const file = await realpath(root + sep + f.path);
    const rel = relative(root, file);
    if (
      isAbsolute(rel) ||
      rel === ".." ||
      rel.startsWith(".." + sep) ||
      ![".png", ".webp", ".jpg", ".jpeg"].includes(extname(file).toLowerCase())
    )
      throw Error("无效帧路径");
    if (!Number.isFinite(f.ms) || f.ms < 0 || f.ms <= last)
      throw Error("帧时间无效");
    frames.push({ ms: f.ms, url: pathToFileURL(file).href });
    last = f.ms;
  }
  if ((last - frames[0].ms) / rate > 30000) throw Error("片段过长，请分段审阅");
  await page.goto(frames[0].url);
  const shown = await page.evaluate(
    async ({ frames, rate }) => {
      if (
        !document.contentType.startsWith("image/") ||
        document.images.length !== 1
      )
        throw Error("无法打开本地图像");
      const target = document.images[0];
      const cache = await Promise.all(
        frames.map(async (f) => {
          const img = new Image();
          img.src = f.url;
          await img.decode();
          return img;
        }),
      );
      const start = performance.now(),
        shown = [];
      for (const [i, f] of frames.entries()) {
        const wait = (f.ms - frames[0].ms) / rate - (performance.now() - start);
        if (wait > 0) await new Promise((r) => setTimeout(r, wait));
        target.src = cache[i].src;
        await target.decode();
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
        shown.push({
          ms: f.ms,
          elapsed: Math.round(performance.now() - start),
        });
      }
      return shown;
    },
    { frames, rate },
  );
  return {
    id: item.id,
    trigger: m.trigger,
    rate,
    shown,
    notice: "帧序列播放记录。请另看关键帧并操作真实样例。",
  };
}
