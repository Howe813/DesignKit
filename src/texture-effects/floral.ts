import { bar, bell, cos, grid, PI, sin, tau } from "./field.js";

export const bloom = grid(
  (g, x, y, dx, dy, d, f, t) => {
    const a = f * (0.83 + 0.17 * sin(2 * t - d));
    g.beginPath();
    for (let k = 0; k < 4; k++) {
      const angle = (k * PI) / 2 + 0.69 * a;
      const u = cos(angle),
        v = sin(angle),
        l = 0.14 + 0.51 * a,
        b = 0.057 + 0.17 * a;
      g.moveTo(x, y);
      g.quadraticCurveTo(
        x + l * 0.62 * u - b * v,
        y + l * 0.62 * v + b * u,
        x + l * u,
        y + l * v,
      );
      g.quadraticCurveTo(
        x + l * 0.62 * u + b * v,
        y + l * 0.62 * v - b * u,
        x,
        y,
      );
    }
    g.fill();
  },
  1.42,
  1.03,
  0.71,
);
export const iris = grid((g, x, y, dx, dy, d, f, t) => {
  const a = 0.69 * Math.sin(t - d * 0.6) * f;
  g.lineWidth = 0.036 + 0.27 * f;
  g.globalAlpha = 0.4 + 0.6 * f;
  g.beginPath();
  g.arc(x - 0.53, y - 0.55, 0.94, 0.12 + a, 1.21 + a + 0.65 * f);
  g.stroke();
}, 1.42);
export const quatrefoil = grid((g, x, y, dx, dy, d, f, t, r, i, j) => {
  const spin = (i + j) & 1 ? 1 : -1;
  const a = spin * (PI / 8 + f * PI * 0.5 + 0.09 * sin(t));
  for (let k = 0; k < 2; k++) {
    const angle = a + (PI / 2) * k;
    const u = cos(angle) * (0.17 + 0.44 * f),
      v = sin(angle) * (0.17 + 0.44 * f);
    bar(g, x - u, y - v, u * 2, v * 2, 0.054 + 0.155 * f);
  }
}, 1.31);
export const fork = grid(
  (g, x, y, dx, dy, d, f, t, r) => {
    const tide = bell(((dy + 0.58 * sin(dx * 0.59 - t)) / r) * 0.99);
    for (let k = 0; k < 3; k++) {
      const a = (tau * k) / 3 + 0.35 * f;
      const u = cos(a),
        v = sin(a);
      bar(g, x, y, u * 0.68, v * 0.68, 0.044 + 0.18 * tide);
    }
  },
  1.42,
  1.23,
  0.71,
);
