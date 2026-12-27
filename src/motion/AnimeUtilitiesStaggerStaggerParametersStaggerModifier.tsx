import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
}) => {
  animate(dots, {
    boxShadow: ["0 0 0px #71deee", "0 0 14px #71deee"],
    scale: [0.14, 1],
    rotate: 225,
    y: [-12, 0],
    duration,
    delay: stagger(24, { modifier: (v) => v % 270 }),
  });
};
export function AnimeUtilitiesStaggerStaggerParametersStaggerModifier(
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
