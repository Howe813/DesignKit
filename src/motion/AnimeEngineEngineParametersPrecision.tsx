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
    modifier: utils.round(+variant),
    onUpdate: () => status(String(utils.get(dot, "x"))),
  });
  action("全局试跑", () => {
    const prev = engine.precision;
    engine.precision = +variant;
    const restore = () => {
      if (engine.precision === +variant) engine.precision = prev;
    };
    const timer = setTimeout(restore, 1800);
    dispose(() => {
      clearTimeout(timer);
      restore();
    });
    a.restart();
  });
};
export function AnimeEngineEngineParametersPrecision(props: MotionProps) {
  return (
    <Stage {...props} choices={["0", "1", "4"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
