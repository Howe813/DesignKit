import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  distance,
  duration,
}) => {
  const a = animate(".dk-runway i", {
    duration,
    x: () => distance,
    rotate: 270,
    scale: 0.64,
  });
};
export function AnimeAnimationTargetsCssSelector(props: MotionProps) {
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
