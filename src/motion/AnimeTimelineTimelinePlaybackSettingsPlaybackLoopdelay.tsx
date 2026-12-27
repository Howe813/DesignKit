import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimeline } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
}) => {
  const a = createTimeline({
    defaults: { duration: duration / 2 },
    loop: 1,
    loopDelay: 650,
  })
    .add(dot, { x: () => distance, rotate: 180 })
    .add(dots[1], { x: distance, rotate: 180 }, "-=180")
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
};
export function AnimeTimelineTimelinePlaybackSettingsPlaybackLoopdelay(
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
