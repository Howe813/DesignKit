import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  status,
}) => {
  let ticks = 0;
  const a = animate(dots, {
    duration,
    loop: 2,
    onLoop: () => status("onLoop · " + ++ticks),
    x: () => distance,
    rotate: 270,
  });
};
export function AnimeAnimationAnimationCallbacksOnloop(props: MotionProps) {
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
