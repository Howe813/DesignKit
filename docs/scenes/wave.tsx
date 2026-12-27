import { useEffect, useRef, useState } from "react";

export default function Orbit({
  initial = 0,
  onMode,
  startPaused = false,
  onPause,
}: {
  initial?: number;
  startPaused?: boolean;
  onPause?: (value: boolean) => void;
  onMode?: (n: number) => void;
} = {}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState(initial);
  const [paused, setPaused] = useState(
    () => startPaused || matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")!;
    let frame = 0,
      time = 0,
      last = 0,
      visible = false;
    function draw(now: number) {
      if (last) time += Math.min(40, now - last) * 0.00085;
      last = now;
      const w = el.width,
        h = el.height,
        scale = Math.min(w / 940, h / 330);
      ctx.setTransform(scale, 0, 0, scale, w / 2, h / 2);
      ctx.clearRect(-w / scale / 2, -h / scale / 2, w / scale, h / scale);
      for (let i = 0; i < 88; i++) {
        const u = i / 87,
          t = u * Math.PI * 2 + time;
        const x = (u - 0.5) * 690,
          y = Math.sin(t * (mode === 1 ? 2 : 1)) * 55;
        const tilt = Math.sin(t + 1) * 0.96;
        const r = mode === 2 ? 56 + 38 * Math.cos(t * 3) : 92;
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          22 + 16 * (1 + Math.cos(t * 2)),
          r,
          tilt,
          0,
          2 * Math.PI,
        );
        ctx.strokeStyle = "hsla(" + (76 + 185 * u) + ",92%,73%,.86)";
        ctx.lineWidth = 1.55;
        ctx.stroke();
      }
    }
    function tick(now: number) {
      draw(now);
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!visible || document.hidden) return;
      const d = Math.min(devicePixelRatio, 2);
      el.width = el.clientWidth * d;
      el.height = el.clientHeight * d;
      draw(performance.now());
      if (!paused) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const resize = new ResizeObserver(refresh);
    observer.observe(el);
    resize.observe(el);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [mode, paused]);
  return (
    <div
      style={{
        background: "#14151b",
        borderRadius: 16,
        overflow: "hidden",
        color: "#ebedf4",
      }}
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label="渐变椭圆组成的流动波形"
        style={{
          display: "block",
          width: "100%",
          height: "clamp(190px,29vw,350px)",
          background:
            "radial-gradient(#ffffff13 1px,transparent 1px) 50% 50%/22px 22px",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "10px 14px",
          borderTop: "1px solid #303139",
        }}
      >
        {["波浪", "双峰", "脉冲", ""].map((label, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={i < 3 ? mode === i : undefined}
            onClick={() => {
              if (i === 3) {
                setPaused(!paused);
                onPause?.(!paused);
              } else {
                setMode(i);
                onMode?.(i);
              }
            }}
            style={{
              cursor: "pointer",
              font: "inherit",
              fontSize: 14,
              color: i === mode ? "#171a11" : "inherit",
              background: i === mode ? "#ccfa74" : "transparent",
              border: "none",
              borderRadius: 9,
              padding: "0 13px",
              minHeight: 44,
              marginLeft: i === 3 ? "auto" : 0,
            }}
          >
            {label || (paused ? "▷ 继续" : "Ⅱ 暂停")}
          </button>
        ))}
      </div>
    </div>
  );
}
