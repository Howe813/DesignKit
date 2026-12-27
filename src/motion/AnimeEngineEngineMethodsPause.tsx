import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { engine, animate, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  action,
  dispose,
}) => {
  const a = animate(dots, {
    duration,
    x: distance,
    rotate: 270,
    delay: stagger(80),
  });
  action("暂停实例", () => a.pause());
  action("恢复", () => a.resume());
  action("全局暂停 1 秒", () => {
    if (engine.paused) return;
    engine.pause();
    const h = setTimeout(() => engine.resume(), 1000);
    dispose(() => {
      clearTimeout(h);
      if (engine.paused) engine.resume();
    });
  });
  action("全局恢复", () => engine.resume());
};
export function AnimeEngineEngineMethodsPause(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
