import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
  variant,
}) => {
  animate(dots, {
    scale: [0.14, 1],
    x: variant === "x" ? stagger([-12, 12], { grid: [11, 4], axis: "x" }) : 0,
    rotate: 225,
    y: variant === "y" ? stagger([-12, 12], { grid: [11, 4], axis: "y" }) : 0,
    duration,
    delay: stagger(24, {
      grid: [11, 4],
      axis: variant as "x" | "y",
      from: "center",
    }),
  });
};
export function AnimeUtilitiesStaggerStaggerParametersStaggerGridAxis(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["x", "y"]} draw={draw}>
      <div
        className="dk-lattice"
        style={{ gridTemplateColumns: "repeat(11,1fr)" }}
      >
        {Array.from({ length: 44 }, (_, i) => (
          <i key={i} data-dot />
        ))}
      </div>
    </Stage>
  );
}
