import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
}) => {
  const point = { x: 0 };
  animate([dot, point], {
    x: distance,
    duration,
    onRender: () =>
      (dots[1].style.transform =
        "translateX(" + point.x + "px) rotate(" + point.x + "deg)"),
  });
};
export function AnimeAnimationTargetsArrayOfTargets(props: MotionProps) {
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
