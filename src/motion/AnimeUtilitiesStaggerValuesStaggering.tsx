import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
}) => {
  animate(dots, {
    scale: [0.14, 1],
    rotate: stagger([0, 300]),
    y: stagger([-14, 14]),
    duration,
    delay: stagger(24, {}),
  });
};
export function AnimeUtilitiesStaggerValuesStaggering(props: MotionProps) {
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
