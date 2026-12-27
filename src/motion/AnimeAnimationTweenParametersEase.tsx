import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, spring } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  const a = animate(dots, {
    duration,
    x: distance,
    rotate: { to: 320, ease: spring({ stiffness: 90 }) },
  });
};
export function AnimeAnimationTweenParametersEase(props: MotionProps) {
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
