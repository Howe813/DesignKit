import { abs, bar, bell, clamp, cos, grid, PI, poly, sin } from "./field.js";

export const twist = grid((g, x, y, dx, dy, d, f, t) => {
  const a = Math.atan2(dy, dx) + 0.56 * f * sin(t * 1.4);
  const u = 0.46 * cos(a),
    v = 0.46 * sin(a);
  bar(g, x - u, y - v, 2 * u, 2 * v, 0.085 + 0.62 * f);
});
export const shear = grid((g, x, y, dx, dy, d, f, t, r) => {
  const q = 0.34 * Math.tanh(dx / r) * Math.tanh((dy / r) * 2);
  const a = 0.065 + 0.396 * bell(Math.max(abs(dx), abs(dy)) / r);
  poly(
    g,
    x - a - q,
    y - 0.44,
    x + a - q,
    y - 0.44,
    x + a + q,
    y + 0.44,
    x - a + q,
    y + 0.44,
  );
});
export const shutter = grid((g, x, y, dx, dy, d, f, t, r) => {
  const a = 0.46 * (1 - 0.98 * bell(dx / (r * 0.65)) * bell(dy / (r * 1.34)));
  const skew = 0.18 * f * Math.tanh(dy);
  poly(
    g,
    x - 0.46,
    y - 0.46,
    x - 0.46 + a * 2,
    y - 0.46 + skew,
    x - 0.46 + a * 2,
    y + 0.46 - skew,
    x - 0.46,
    y + 0.46,
  );
});
export const lift = grid((g, x, y, dx, dy, d, f, t, r) => {
  const k = bell(dy / (r * 0.54)) * (0.7 + 0.3 * cos(dx * 0.67 - t));
  const a = 0.12 - 0.56 * k;
  g.beginPath();
  g.moveTo(x - 0.46, y + 0.46);
  g.lineTo(x - 0.46, y - 0.46);
  g.lineTo(x + 0.46, y - 0.46);
  g.quadraticCurveTo(x - a, y - a, x - 0.46 + 0.46 * k, y + 0.46);
  g.fill();
  g.globalAlpha = 0.25 + 0.5 * k;
  poly(
    g,
    x - 0.46 + 0.46 * k,
    y + 0.46,
    x + 0.46,
    y - 0.46,
    x + 0.46,
    y - 0.4 + 0.72 * k,
  );
  g.globalAlpha = 1;
}, 1.1);
export const fill = grid(
  (g, x, y, dx, dy, d, f, t, r) => {
    const level = clamp(
      0.5 - ((dy + 0.91 * sin(0.58 * dx + t * 1.8)) / r) * 0.62,
    );
    const l = 0.64,
      b = 0.59;
    poly(g, x - l, y, x, y - b, x + l, y, x, y + b * (level * 1.75 - 0.75));
    g.globalAlpha = 0.16;
    poly(g, x - l, y, x, y + b, x + l, y, x, y + b * (level * 1.75 - 0.75));
    g.globalAlpha = 1;
  },
  1.4,
  0.69,
  0.7,
);
export const flip = grid((g, x, y, dx, dy, d, f, t, r) => {
  const front =
    clamp(0.5 - dx * 0.23 + 0.2 * sin(2 * t - dy)) *
    bell((dy / (0.59 * r)) ** 3);
  const scale = cos(front * PI);
  const width = abs(scale) * 0.87;
  g.globalAlpha = 0.12 + 0.86 * clamp(-scale * 3);
  g.fillRect(x - width / 2, y - 0.437, width, 0.874);
}, 0.98);
