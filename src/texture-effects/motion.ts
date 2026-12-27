import { clamp, sin } from "./field.js";
import { paint } from "./paint.js";
import type { TextureKey } from "./catalog.js";

export function mount(canvas: HTMLCanvasElement, id: string) {
  const ctx = canvas.getContext("2d");
  const button = canvas.parentElement;
  if (!ctx || !button) return;
  const g = ctx,
    host = button;
  const draw = paint[id.slice("texture-".length) as TextureKey];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let raf = 0,
    last = 0,
    visible = false,
    paused = false,
    speed = 1,
    t = 0;
  let w = 0,
    h = 0,
    x = 0.54,
    y = 0.48,
    tx = x,
    ty = y,
    active = false;
  let ink: string | undefined,
    nextColor = 0;
  function render() {
    if (!visible || document.hidden || !w || !h || listeners.signal.aborted)
      return;
    g.clearRect(0, 0, w, h);
    g.globalAlpha = 1;
    if (!ink || ink.includes("var(") || ink === "currentColor") {
      if (t >= nextColor) {
        g.fillStyle = getComputedStyle(host).color;
        nextColor = t + 0.45;
      }
    } else g.fillStyle = ink;
    g.strokeStyle = g.fillStyle;
    draw({
      g,
      w,
      h,
      x: w * x,
      y: h * y,
      t,
      r:
        Math.min(7, Math.max(2.3, Math.min(w, h) * 0.34)) *
        (1 + 0.045 * sin(t * 2)),
    });
  }
  function running() {
    return (
      !paused &&
      speed > 0 &&
      !reduce.matches &&
      visible &&
      !document.hidden &&
      w > 0 &&
      h > 0 &&
      !listeners.signal.aborted
    );
  }
  function frame(now: number) {
    raf = 0;
    if (!running()) return;
    const dt = last ? Math.min(0.06, (now - last) / 1000) : 0;
    last = now;
    t += dt * speed;
    const ease = 1 - Math.exp(-dt * (active ? 18 : 4));
    x += ((active ? tx : 0.5 + 0.27 * sin(0.59 * t + 0.15)) - x) * ease;
    y += ((active ? ty : 0.5 + 0.22 * sin(0.83 * t - 0.1)) - y) * ease;
    render();
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(raf);
    last = raf = nextColor = 0;
    render();
    if (running()) raf = requestAnimationFrame(frame);
  }
  function resize() {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) {
      w = h = 0;
      sync();
      return;
    }
    const unit = Math.max(
      13,
      Math.sqrt((width * height) / 1150),
      Math.max(width, height) / 100,
    );
    w = width / unit;
    h = height / unit;
    const scale = Math.min(
      devicePixelRatio || 1,
      2,
      3000 / Math.max(width, height),
    );
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    g.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    sync();
  }
  function target(a: number, b: number, hold = true) {
    if (paused || speed === 0) return;
    active = hold;
    tx = clamp(a);
    ty = clamp(b);
    if (reduce.matches) {
      x = tx;
      y = ty;
      render();
    }
  }
  function pointer(e: PointerEvent) {
    if (!e.isPrimary) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width && rect.height)
      target(
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height,
      );
  }
  function reset() {
    target(0.5, 0.5, false);
  }
  function leave(e: PointerEvent) {
    if (e.pointerType === "mouse" && !host.hasPointerCapture(e.pointerId))
      reset();
  }
  host.addEventListener("pointermove", pointer, options);
  host.addEventListener(
    "pointerdown",
    (e) => {
      if (e.isPrimary && e.button === 0) {
        host.setPointerCapture(e.pointerId);
        pointer(e);
      }
    },
    options,
  );
  host.addEventListener("pointerleave", leave, options);
  host.addEventListener("pointercancel", reset, options);
  host.addEventListener(
    "lostpointercapture",
    (e) => {
      if (e.pointerType === "mouse" && !host.matches(":hover")) reset();
    },
    options,
  );
  host.addEventListener("blur", reset, options);
  host.addEventListener(
    "click",
    (e) => {
      if (!e.detail) target(x >= 0.5 ? 0.24 : 0.76, y >= 0.5 ? 0.32 : 0.68);
    },
    options,
  );
  host.addEventListener(
    "keydown",
    (e) => {
      const a = active ? tx : x,
        b = active ? ty : y;
      switch (e.key) {
        case "ArrowLeft":
          target(a - 0.1, b);
          break;
        case "ArrowRight":
          target(a + 0.1, b);
          break;
        case "ArrowUp":
          target(a, b - 0.1);
          break;
        case "ArrowDown":
          target(a, b + 0.1);
          break;
        case "Escape":
          reset();
          break;
        default:
          return;
      }
      e.preventDefault();
    },
    options,
  );
  const intersection = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  });
  const size = new ResizeObserver(resize);
  intersection.observe(canvas);
  size.observe(canvas);
  document.addEventListener("visibilitychange", sync, options);
  reduce.addEventListener("change", sync, options);
  window.addEventListener("resize", resize, options);
  return {
    update(stop: boolean, rate: number, color?: string) {
      paused = stop;
      speed = Number.isFinite(rate) ? Math.max(0, Math.min(8, rate)) : 1;
      ink = color;
      sync();
    },
    dispose() {
      listeners.abort();
      intersection.disconnect();
      size.disconnect();
      cancelAnimationFrame(raf);
    },
  };
}
