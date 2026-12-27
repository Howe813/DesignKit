import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  variant,
}) => {
  const a = animate(dots, {
    duration,
    delay: +variant,
    x: () => distance,
    rotate: 270,
  });
};
export function AnimeAnimationAnimationPlaybackSettingsDelay(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["0", "400", "1000"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
