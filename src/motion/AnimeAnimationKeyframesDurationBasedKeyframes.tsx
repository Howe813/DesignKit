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
    keyframes: [
      { x: distance, y: 14, duration: duration * 0.65 },
      { scale: 0.7, rotate: 180 },
      { x: 0, y: 0, scale: 1 },
    ],
  });
};
export function AnimeAnimationKeyframesDurationBasedKeyframes(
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
