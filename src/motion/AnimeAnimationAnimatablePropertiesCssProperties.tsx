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
    left: distance,
    borderRadius: "50%",
    filter: "hue-rotate(170deg)",
  });
};
export function AnimeAnimationAnimatablePropertiesCssProperties(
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
