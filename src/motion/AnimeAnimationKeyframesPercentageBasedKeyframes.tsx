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
    keyframes: {
      "0%": { x: 0 },
      "40%": { x: distance, rotate: 170 },
      "100%": { x: 0, scale: 0.55 },
    },
  });
};
export function AnimeAnimationKeyframesPercentageBasedKeyframes(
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
