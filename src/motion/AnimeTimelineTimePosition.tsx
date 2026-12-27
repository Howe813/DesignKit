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
  const a = createTimeline({ defaults: { duration: duration / 2 } })
    .add(dot, { x: () => distance, rotate: 180 })
    .label("beat", duration * 0.35)
    .add(dots[1], { rotate: 360 }, variant === "0" ? 0 : variant)
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
};
export function AnimeTimelineTimePosition(props: MotionProps) {
  return (
    <Stage
      {...props}
      choices={["beat", "<", "<<", "+=300", "-=250", "*=.5", "0"]}
      draw={draw}
    >
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
