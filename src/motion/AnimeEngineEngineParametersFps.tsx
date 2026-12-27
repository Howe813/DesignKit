import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { engine, animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
  action,
  dispose,
}) => {
  const a = animate(dots, {
    x: distance,
    rotate: 280,
    duration,
    loop: 1,
    alternate: true,
    frameRate: +variant,
    onUpdate: () => status(String(utils.get(dot, "x"))),
  });
  action("全局试跑", () => {
    const prev = engine.fps;
    engine.fps = +variant;
    const restore = () => {
      if (engine.fps === +variant) engine.fps = prev;
    };
    const timer = setTimeout(restore, 1800);
    dispose(() => {
      clearTimeout(timer);
      restore();
    });
    a.restart();
  });
};
export function AnimeEngineEngineParametersFps(props: MotionProps) {
  return (
    <Stage {...props} choices={["8", "24", "60"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
