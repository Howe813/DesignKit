import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  const a = animate(dots, {
    duration,
    x: distance,
    scale: 0.75,
    skew: 28,
    rotate: 270,
  });
};
export function AnimeAnimationAnimatablePropertiesCssTransforms(
  props: MotionProps,
) {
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
