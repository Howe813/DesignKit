import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  variant,
}) => {
  duration = +variant;
  const a = animate(dots, {
    duration: duration * 1.6,
    x: () => distance,
    rotate: 270,
  });
};
export function AnimeAnimationAnimationPlaybackSettingsDuration(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["500", "1400", "2400"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
