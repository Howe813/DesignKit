import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  animate(dot, { points: "100,4 185,50 100,96 15,50", duration });
};
export function AnimeAnimationAnimatablePropertiesSvgAttributes(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <svg viewBox="0 0 200 100">
        <polygon
          data-dot
          points="20,10 180,10 180,90 20,90"
          fill="currentColor"
        />
      </svg>
    </Stage>
  );
}
