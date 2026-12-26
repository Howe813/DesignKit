import fs from "node:fs";
const report = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const nodes = report.rows.flatMap((r) => r.incomplete.flatMap((x) => x.nodes));
const pairs = new Map();
function lum(rgb) {
  return rgb.reduce(
    (sum, x, i) =>
      sum +
      [0.2126, 0.7152, 0.0722][i] *
        (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4),
    0,
  );
}
function parse(rgb) {
  if (!/^rgb\(\d+, \d+, \d+\)$/.test(rgb))
    throw Error("Unsupported color " + rgb);
  return rgb.match(/\d+/g).map((x) => Number(x) / 255);
}
for (const n of nodes) {
  const color = n.foreground,
    bg = n.layers[0];
  const key = color + " on " + bg;
  const fg = lum(parse(color));
  let rgb;
  if (bg.startsWith("color(srgb ")) {
    const [r, g, b, a] = bg.match(/[\d.]+/g).map(Number);
    rgb = [r, g, b].map((c) => a * c + (1 - a) * (fg < 0.5 ? 0 : 1));
  } else rgb = parse(bg);
  const back = lum(rgb),
    ratio = (Math.max(fg, back) + 0.05) / (Math.min(fg, back) + 0.05);
  const row = pairs.get(key) || { color, bg, ratio, count: 0 };
  row.count++;
  pairs.set(key, row);
}
console.log(
  JSON.stringify(
    {
      source: report.id,
      nodes: nodes.length,
      pairs: [...pairs.values()],
      minimum: Math.min(...[...pairs.values()].map((x) => x.ratio)),
    },
    null,
    2,
  ),
);
