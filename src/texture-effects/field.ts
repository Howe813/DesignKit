export type Pen = CanvasRenderingContext2D;
export type Scene = {
  g: Pen;
  w: number;
  h: number;
  x: number;
  y: number;
  t: number;
  r: number;
};
export const { sin, cos, PI, exp, hypot, abs } = Math;
export const tau = 2 * PI;
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const bell = (d: number) => exp(-d * d);
export function poly(g: Pen, ...points: number[]) {
  g.beginPath();
  g.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
  g.closePath();
  g.fill();
}
export function dot(g: Pen, x: number, y: number, r: number) {
  g.beginPath();
  g.arc(x, y, r, 0, tau);
  g.fill();
}
export function bar(
  g: Pen,
  x: number,
  y: number,
  u: number,
  v: number,
  thickness: number,
) {
  const k = thickness / (2 * (hypot(u, v) || 1));
  const a = v * k,
    b = -u * k;
  poly(
    g,
    x + a,
    y + b,
    x + u + a,
    y + v + b,
    x + u - a,
    y + v - b,
    x - a,
    y - b,
  );
}
export type Tile = (
  g: Pen,
  x: number,
  y: number,
  dx: number,
  dy: number,
  d: number,
  f: number,
  t: number,
  r: number,
  i: number,
  j: number,
) => void;
// Coordinates are in cells. Signed offsets keep the field continuous during resizes.
export function grid(tile: Tile, sx = 1, sy = sx, stagger = 0) {
  return (s: Scene) => {
    const { w, h, x, y, t, r, g } = s;
    const nx = Math.ceil(w / sx / 2) + 1,
      ny = Math.ceil(h / sy / 2) + 1;
    for (let j = -ny; j <= ny; j++) {
      const py = h / 2 + j * sy,
        dy = py - y;
      for (let i = -nx; i <= nx; i++) {
        const px = w / 2 + i * sx + (j & 1) * stagger,
          dx = px - x,
          d = hypot(dx, dy);
        tile(g, px, py, dx, dy, d, bell(d / r), t, r, i, j);
      }
    }
  };
}
