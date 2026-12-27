import React, { useLayoutEffect, useRef, useState } from "react";
import { createScope } from "animejs/scope";
export type MotionProps = {
  duration?: number;
  variant?: string;
  defaultVariant?: string;
  onVariant?: (value: string) => void;
};
type PlayContext = {
  root: HTMLDivElement;
  dots: HTMLElement[];
  dot: HTMLElement;
  distance: number;
  duration: number;
  variant: string;
  signal: AbortSignal;
  status: (value: string | number) => void;
  action: (name: string, fn: () => void) => void;
  dispose: (fn: () => void) => void;
};
type StageProps = MotionProps & {
  choices: string[];
  draw: (context: PlayContext) => void;
  children: React.ReactNode;
};
export function Stage({
  duration = 1400,
  variant,
  defaultVariant,
  choices,
  onVariant,
  draw,
  children,
}: StageProps) {
  const host = useRef<HTMLDivElement>(null),
    controls = useRef<HTMLDivElement>(null),
    readout = useRef<HTMLSpanElement>(null);
  const [run, replay] = useState(0),
    [choice, select] = useState(defaultVariant ?? choices[0] ?? ""),
    [reduce, setReduce] = useState(
      () =>
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const current = variant ?? choice;
  useLayoutEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)"),
      change = () => {
        setReduce(m.matches);
        replay(0);
      };
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, []);
  useLayoutEffect(() => {
    const root = host.current!,
      bar = controls.current!,
      out = readout.current!,
      controller = new AbortController(),
      { signal } = controller;
    const status = (value: string | number) => {
      if (!signal.aborted) out.textContent = String(value);
    };
    if (reduce && !run) {
      status("减动模式 · 手动播放");
      return;
    }
    const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-dot]")),
      dot = dots[0];
    const clean: Array<() => void> = [];
    const scope = createScope({ root });
    const action = (name: string, fn: () => void) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = name;
      b.addEventListener(
        "click",
        () =>
          scope.execute(() => {
            fn();
          }),
        { signal },
      );
      bar.append(b);
    };
    status("第 " + (run + 1) + " 次");
    const stop = () => {
      if (signal.aborted) return;
      controller.abort();
      clean.reverse().forEach((fn) => fn());
      scope.revert();
      bar.replaceChildren();
    };
    try {
      scope.add(() => {
        draw({
          root,
          dots,
          dot,
          distance: Math.max(64, root.clientWidth - 84),
          duration,
          variant: current,
          signal,
          status,
          action,
          dispose: (fn) => clean.push(fn),
        });
      });
      const paused = new Set<Animation>();
      document.addEventListener(
        "visibilitychange",
        () => {
          if (document.hidden) {
            for (const a of root.getAnimations({ subtree: true }))
              if (a.playState === "running") {
                paused.add(a);
                a.pause();
              }
          } else {
            for (const a of paused) if (a.playState === "paused") a.play();
            paused.clear();
          }
        },
        { signal },
      );
    } catch (error) {
      stop();
      out.textContent = "无法启动 · " + String(error);
      console.error(error);
    }
    return stop;
  }, [run, current, duration, reduce, draw]);
  return (
    <section className="dk-motion" data-run={run}>
      <div
        key={[run, current, duration, reduce].join(":")}
        ref={host}
        className="dk-motion-stage"
      >
        {children}
      </div>
      <div className="dk-motion-controls">
        <button type="button" onClick={() => replay((n) => n + 1)}>
          {reduce && !run ? "播放一次" : "重播"}
        </button>
        {choices.length > 0 && (
          <select
            aria-label="动效变体"
            value={current}
            onChange={(e) => {
              select(e.target.value);
              onVariant?.(e.target.value);
            }}
          >
            {choices.map((v) => (
              <option value={v} key={v}>
                {v === " " ? "空格" : v || "空白"}
              </option>
            ))}
          </select>
        )}
        <div ref={controls} />
        <span ref={readout} />
      </div>
    </section>
  );
}
