import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createTimeline, waapi } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
}) => {
  const a = createTimeline({ defaults: { duration: duration / 2 } })
    .add(dot, { x: () => distance, rotate: 180 })
    .sync(
      waapi.animate(dots[1], { rotate: 360, y: 20, duration, autoplay: false }),
      0,
    )
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
};
export function AnimeTimelineSyncWaapiAnimations(props: MotionProps) {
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
