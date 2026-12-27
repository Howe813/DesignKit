import * as React from "react";

const styles = `.rfx-flame{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-flame *{box-sizing:border-box}
.rfx-flame button,.rfx-flame input,.rfx-flame select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-flame button{cursor:pointer;min-width:44px}
.rfx-flame button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-flame button:disabled{opacity:.55;cursor:not-allowed}
.rfx-flame button[aria-pressed=true],.rfx-flame button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-flame :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-flame .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-flame small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-flame canvas{width:100%;border-radius:14px;touch-action:pan-y}
.rfx-flame label{display:flex;align-items:center;gap:6px;max-width:100%}
@media(prefers-reduced-motion:reduce){.rfx-flame *,.rfx-flame *::before,.rfx-flame *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function PointerFlame({
  intensity = 65,
  paused = false,
}: { intensity?: number; paused?: boolean } = {}) {
  const canvas = React.useRef<HTMLCanvasElement>(null),
    [still, stop] = React.useState(paused),
    [level, set] = React.useState(intensity),
    [aim, move] = React.useState(50);
  const settings = React.useRef({ level, aim }),
    refresh = React.useRef<() => void>(() => {});
  React.useLayoutEffect(() => {
    settings.current = { level, aim };
    refresh.current();
  }, [level, aim]);
  React.useEffect(() => {
    const c = canvas.current!,
      ctx = c.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      disposed = false,
      last = -100;
    function draw(now: number) {
      const { level, aim } = settings.current;
      const t = still || reduced.matches ? 1 : now / 1000,
        power = level / 100;
      if (!ctx) return;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#140f20";
      ctx.fillRect(0, 0, 800, 360);
      ctx.globalCompositeOperation = "lighter";
      const wind = (aim - 50) * 5;
      for (let i = 0; i < 180; i++) {
        const h = (i * 0.618 + t * (0.45 + 0.15 * Math.sin(i))) % 1;
        const x =
          400 +
          wind * h * h +
          Math.sin(i * 18 + 3 * h) * 62 * (1 - h) +
          Math.sin(t * 5 - i * 0.25 + h * 8) * h * 36;
        const y = 322 - h * (174 + power * 128),
          r = (1 - h) * 42 + 2;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(
          0,
          "rgba(255," +
            Math.floor(145 - 102 * h) +
            ",22," +
            (0.08 + power * 0.24) * (1 - h) +
            ")",
        );
        g.addColorStop(1, "rgba(188,23,48,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (let i = 0; i < 32; i++) {
        const h = (i * 0.51 + t * 0.27) % 1;
        ctx.fillStyle = "rgba(255,157,72," + (1 - h) + ")";
        ctx.fillRect(
          400 + wind * h + Math.sin(i * 12 + h * 5) * 120,
          320 - h * 300,
          3,
          5,
        );
      }
    }
    function tick(now: number) {
      if (now - last > 32) {
        draw(now);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (disposed || !visible || document.hidden) return;
      draw(performance.now());
      if (!still && !reduced.matches) frame = requestAnimationFrame(tick);
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(c);
    refresh.current = () => {
      if (still || reduced.matches) sync();
    };
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      disposed = true;
      refresh.current = () => {};
      io.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [still]);
  return (
    <section className="rfx-flame">
      <style>{styles}</style>
      <canvas
        width="800"
        height="360"
        ref={canvas}
        aria-label="火焰与火星"
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          move(
            Math.round(
              Math.min(
                100,
                Math.max(0, ((e.clientX - b.left) / b.width) * 100),
              ),
            ),
          );
        }}
      />
      <div className="row">
        <button type="button" aria-pressed={still} onClick={() => stop(!still)}>
          {still ? "继续" : "暂停"}
        </button>
        <label>
          风向
          <input
            type="range"
            value={aim}
            onChange={(e) => move(+e.target.value)}
          />
        </label>
        <label>
          强度
          <input
            type="range"
            value={level}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
