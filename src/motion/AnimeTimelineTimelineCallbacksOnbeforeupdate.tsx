import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimeline } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  status,
}) => {
  let ticks = 0;
  const a = createTimeline({
    defaults: { duration: duration / 2 },
    onBeforeUpdate: () => status("onBeforeUpdate · " + ++ticks),
  })
    .add(dot, { x: () => distance, rotate: 180 })
    .add(dots[1], { x: distance, rotate: 180 }, "-=180")
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
};
export function AnimeTimelineTimelineCallbacksOnbeforeupdate(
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
