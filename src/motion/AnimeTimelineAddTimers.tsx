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
  const a = createTimeline({ defaults: { duration: duration / 2 } })
    .add(dot, { x: () => distance, rotate: 180 })
    .add({
      duration: duration / 2,
      onUpdate: (t) => status(Math.round(t.currentTime)),
    })
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
};
export function AnimeTimelineAddTimers(props: MotionProps) {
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
