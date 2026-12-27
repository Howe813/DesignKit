import * as React from "react";

const styles = `.rfx-rays{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-rays *{box-sizing:border-box}
.rfx-rays button,.rfx-rays input,.rfx-rays select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-rays button{cursor:pointer;min-width:44px}
.rfx-rays button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-rays button:disabled{opacity:.55;cursor:not-allowed}
.rfx-rays button[aria-pressed=true],.rfx-rays button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-rays :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-rays .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-rays small{font-size:13px;color:var(--dk-text-secondary,#505c73)}
.rfx-rays canvas{width:100%;border-radius:14px;touch-action:pan-y}
.rfx-rays label{display:flex;align-items:center;gap:6px;max-width:100%}
@media(prefers-reduced-motion:reduce){.rfx-rays *,.rfx-rays *::before,.rfx-rays *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function LightRays({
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
      ctx.fillStyle = "#081e31";
      ctx.fillRect(0, 0, 800, 360);
      ctx.globalCompositeOperation = "lighter";
      const cx = aim * 8;
      for (let i = 0; i < 74; i++) {
        const tip = cx + (i - 37) * 13 + 55 * Math.sin(t * 0.65 + i * 0.21),
          wide = 6 + 20 * Math.sin(i * 4) ** 2;
        const g = ctx.createLinearGradient(0, 0, 0, 360);
        g.addColorStop(
          0,
          "rgba(159,244,231," +
            (0.08 + power * 0.3) * (0.6 + 0.4 * Math.cos(i * 5 + t)) +
            ")",
        );
        g.addColorStop(1, "rgba(55,135,240,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx, -68);
        ctx.lineTo(tip - wide, 360);
        ctx.lineTo(tip + wide, 360);
        ctx.fill();
      }
      for (let i = 0; i < 92; i++) {
        ctx.fillStyle = "rgba(173,245,241,.36)";
        ctx.fillRect((i * 113 + t * 9) % 800, (i * 43 + t * 7) % 360, 2, 2);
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
    <section className="rfx-rays">
      <style>{styles}</style>
      <canvas
        width="800"
        height="360"
        ref={canvas}
        aria-label="漂移光束"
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
          光源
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
