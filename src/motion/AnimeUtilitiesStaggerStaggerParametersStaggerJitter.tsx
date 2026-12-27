import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
}) => {
  animate(dots, {
    scale: [0.14, 1],
    rotate: 225,
    y: [-12, 0],
    duration,
    delay: stagger(24, { jitter: 180, seed: 51 }),
  });
};
export function AnimeUtilitiesStaggerStaggerParametersStaggerJitter(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-lattice">
        {Array.from({ length: 45 }, (_, i) => (
          <i key={i} data-dot />
        ))}
      </div>
    </Stage>
  );
}
