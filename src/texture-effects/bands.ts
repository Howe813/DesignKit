import { bar, bell, cos, grid, sin, type Scene } from "./field.js";

// Sample along each vertical edge so folds remain continuous between rows.
export function curtain({ g, w, h, x, y, r }: Scene) {
  for (let u = -1; u < w + 1; u++) {
    g.beginPath();
    for (const sign of [1, -1]) {
      const count = Math.ceil(h * 2);
      for (let j = 0; j <= count; j++) {
        const v = h * (sign === 1 ? j / count : 1 - j / count);
        const pull = bell((u - x) / r) * bell((v - y) / (r * 1.33));
        g.lineTo(u + sign * (0.46 - 0.43 * pull) + (u - x) * 0.18 * pull, v);
      }
    }
    g.fill();
  }
}
export function blinds({ g, w, h, x, y, r, t }: Scene) {
  for (let u = 0; u < w + 1; u += 0.95) {
    const a = 0.45 * bell((u - x) / r),
      k = 0.24 * sin(t + (u - x) * 0.48);
    g.beginPath();
    g.moveTo(u - 0.027, 0);
    g.quadraticCurveTo(u - a, y * 0.35, u - a, y);
    g.quadraticCurveTo(u - a, y + (h - y) * 0.65, u - 0.027, h);
    g.lineTo(u + 0.027, h);
    g.quadraticCurveTo(u + a, h, u + a, y + k * a);
    g.quadraticCurveTo(u + a, 0, u + 0.027, 0);
    g.fill();
  }
}
export function beam({ g, w, h, x, y, t, r }: Scene) {
  for (let u = 0; u < w + 0.5; u += 0.61) {
    const d = (u - x) / r;
    const a = bell(d * 3);
    const width = 0.04 + 0.43 * a;
    g.globalAlpha = 0.3 + 0.7 * a;
    g.fillRect(u - width / 2, 0, width, h);
    g.globalAlpha = 0.25 + 0.7 * bell(d);
    g.fillRect(
      u - width / 2,
      y + sin(t * 2 + d * 4) * 0.86 - 0.36,
      width,
      0.72,
    );
  }
}
export const rise = grid(
  (g, x, y, dx, dy, d, f, t, r) => {
    const offset = 0.54 * bell(dx / r) * (0.62 + 0.38 * cos(t * 2 + dy));
    for (let k = -1; k <= 1; k++) {
      const a = x + k * 0.31,
        b = y - offset;
      g.beginPath();
      g.moveTo(a - 0.29, b - 0.8);
      g.lineTo(a - 0.29, b - 0.23);
      g.lineTo(a + 0.29, b + 0.23);
      g.lineTo(a + 0.29, b + 0.8);
      g.lineWidth = 0.11 + 0.095 * f;
      g.stroke();
    }
  },
  1.56,
  1.64,
);
export function mountain({ g, w, h, x, y, t, r }: Scene) {
  const rows = Math.ceil(h / 1.3) + 3;
  for (let u = -1; u < w + 1; u += 0.63) {
    const ridge = bell((u - x) / r);
    g.beginPath();
    for (let j = -2; j <= rows; j++) {
      const v = j * 1.3;
      const slope = ridge * bell((v - y) / (r * 1.45));
      const summit = v - slope * (1.7 + 0.32 * sin(t * 1.4 + u * 0.6));
      const side = (j & 1 ? 1 : -1) * (0.24 - 0.21 * slope);
      g.lineTo(u + side, summit);
      g.lineTo(u + side, summit + 0.54);
    }
    g.lineWidth = 0.2 + 0.13 * ridge;
    g.stroke();
  }
}
export const swell = grid(
  (g, x, y, dx, dy, d, f, t, r) => {
    const wave = 0.5 + 0.5 * cos(d * 1.65 - t * 3);
    const thickness = 0.084 + f * (0.17 + 0.3 * wave);
    g.fillRect(
      x - 0.655,
      y - 0.5 * thickness - 0.31 * f * wave,
      1.31,
      thickness,
    );
  },
  1.46,
  0.8,
);
export const glow = grid(
  (g, x, y, dx, dy, d, f, t, r) => {
    const light = bell(dx / (r * 0.76)) * bell(dy / (r * 0.48));
    g.globalAlpha = 0.09 + 0.32 * light;
    g.fillRect(x - 1.08, y - 0.21, 2.16, 0.42);
    g.globalAlpha = 0.1 + 0.9 * light;
    g.fillRect(x - 1.08, y - 0.088, 2.16, 0.176);
  },
  2.49,
  0.68,
);
export const current = grid(
  (g, x, y, dx, dy, d, f, t, r) => {
    const phase = dx * 0.84 + dy * 0.52 - t * 2.9;
    const stream = bell(dy / r);
    const a = stream * Math.pow(sin(phase), 7) * 0.81;
    const u = 0.54 * cos(a),
      v = 0.54 * sin(a);
    g.globalAlpha = 0.27 + 0.72 * stream;
    bar(g, x - u, y - v, 2 * u, 2 * v, 0.14);
  },
  1.21,
  0.79,
);
