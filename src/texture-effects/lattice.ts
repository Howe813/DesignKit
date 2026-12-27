import { abs, bar, bell, cos, dot, grid, PI, sin, tau } from "./field.js";

export const warp = grid((g, x, y, dx, dy, d, f, t, r) => {
  const a = 0.21 + 0.71 * bell(dx / (r * 0.68)),
    b = 0.21 + 0.71 * bell(dy / (r * 0.68));
  g.fillRect(x - a / 2, y - b / 2, a, b);
});
export const pinch = grid((g, x, y, dx, dy, d, f) => {
  const a = 0.93 - 0.82 * f;
  g.fillRect(x - a / 2 - dx * f * 0.11, y - a / 2 - dy * f * 0.11, a, a);
});
export const watch = grid((g, x, y, dx, dy, d, f) => {
  g.globalAlpha = 0.15;
  dot(g, x, y, 0.45);
  g.globalAlpha = 0.75 + 0.25 * f;
  const offset = 0.24 / (d + 1);
  dot(g, x - dx * offset, y - dy * offset, 0.079 + 0.256 * f * f);
});
export const pillars = grid(
  (g, x, y, dx, dy, d, f, t) => {
    const top = y - f * (1.32 + 0.21 * cos(t * 2 - d));
    g.globalAlpha = 0.22;
    g.fillRect(x - 0.387, top, 0.774, y + 0.82 - top);
    g.globalAlpha = 0.5;
    g.fillRect(x - 0.39, top, 0.046, y + 0.82 - top);
    g.globalAlpha = 1;
    g.beginPath();
    g.ellipse(x, top, 0.39, 0.19, 0, 0, tau);
    g.fill();
  },
  0.84,
  1.14,
);
export const settle = grid(
  (g, x, y, dx, dy, d, f, t, r, i, j) => {
    const phase = sin(74 * i + j * 39) * 4;
    const jitter = 0.32 * sin(phase + 0.7 * t) + 0.09 * sin(phase * 6 + t);
    g.fillRect(x - 0.57, y - 0.084 + jitter * (1 - f) ** 3, 1.14, 0.168);
  },
  1.25,
  0.8,
);
export const gaze = grid((g, x, y, dx, dy, d, f) => {
  const a = Math.atan2(dy, dx);
  const angle = Math.atan2(sin(2 * a), cos(2 * a)) * 0.5 * Math.min(1, f * 2);
  const u = 0.37 * cos(angle),
    v = 0.37 * sin(angle);
  g.globalAlpha = 0.16 + 0.84 * f;
  bar(g, x - u, y - v, 2 * u, 2 * v, 0.094 + 0.08 * f);
}, 0.87);
export const gears = grid((g, x, y, dx, dy, d, f, t, r, i, j) => {
  const phase = (i + j) & 1 ? 1 : -1;
  const rot = phase * (0.32 * t + 0.78 * bell(dy / r) + 0.33 * bell(dx / r));
  g.globalAlpha = 0.44 + 0.55 * f;
  for (let k = 0; k < 3; k++) {
    const a = rot + (k * PI) / 3,
      u = 0.49 * cos(a),
      v = 0.49 * sin(a);
    bar(g, x - u, y - v, 2 * u, 2 * v, 0.048);
  }
  dot(g, x, y, 0.113);
}, 1.17);
export const cells = grid((g, x, y, dx, dy, d, f, t, r) => {
  const b = bell((abs(dx) + abs(dy)) / (r * 1.24));
  const side = 0.13 + 0.76 * b * (0.91 + 0.09 * cos(2 * d - t * 3));
  g.globalAlpha = 0.12;
  g.fillRect(x - 0.46, y - 0.46, 0.92, 0.92);
  g.globalAlpha = 0.94;
  g.fillRect(x - side / 2, y - side / 2, side, side);
});
export const sphere = grid((g, x, y, dx, dy, d, f, t, r) => {
  const z = d / r;
  const lens = 0.43 * bell(z * 1.32);
  const rim = bell((z - 0.95) * 3.4);
  dot(g, x + dx * lens, y + dy * lens, 0.37 + 0.13 * lens - 0.326 * rim);
}, 0.86);
export const pop = grid((g, x, y, dx, dy, d, f, t, r, i, j) => {
  const bounce = Math.max(0, sin(4 * t - d * 1.7 + i * 0.31 + j * 0.61));
  const p = f * f;
  dot(g, x, y - 0.29 * p * bounce, 0.052 + p * (0.22 + 0.154 * bounce));
});
export const magnet = grid((g, x, y, dx, dy, d, f, t, r) => {
  const pull = 0.74 * bell((d - r * 0.38) / (r * 0.45));
  const curve = 0.14 * f * sin(t * 1.7);
  const side = 0.15 + 0.52 * pull ** 3;
  g.globalAlpha = 0.74 + 0.26 * f;
  g.fillRect(
    x - dx * pull + dy * curve - side / 2,
    y - dy * pull - dx * curve - side / 2,
    side,
    side,
  );
}, 0.72);
