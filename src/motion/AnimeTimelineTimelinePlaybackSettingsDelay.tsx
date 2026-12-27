import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimeline } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
}) => {
  const a = createTimeline({
    defaults: { duration: duration / 2 },
    delay: +variant,
  })
    .add(dot, { x: () => distance, rotate: 180 })
    .add(dots[1], { x: distance, rotate: 180 }, "-=180")
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
};
export function AnimeTimelineTimelinePlaybackSettingsDelay(props: MotionProps) {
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
