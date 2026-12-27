import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimeline, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
}) => {
  createTimeline().add(
    dots,
    { scale: [0.2, 1], rotate: 270, duration },
    stagger(24),
  );
};
export function AnimeUtilitiesStaggerTimelinePositionsStaggering(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-lattice">
        {Array.from({ length: 45 }, (_, i) => (
          <i key={i} data-dot />
        ))}
      </div>
    </Stage>
  );
}
