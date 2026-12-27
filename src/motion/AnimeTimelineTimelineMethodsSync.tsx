import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createTimeline } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  status,
  action,
}) => {
  const a = createTimeline({ defaults: { duration: duration / 2 }, loop: 2 })
    .add(dot, { x: () => distance, rotate: 180 })
    .add(dots[1], { x: distance, rotate: 180 }, "-=180")
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
  action("sync", () => {
    a.sync(animate(dot, { scale: 1.7, autoplay: false }), 0).restart();
    status("sync ✓");
  });
  action("播放", () => a.resume());
  action("暂停", () => a.pause());
};
export function AnimeTimelineTimelineMethodsSync(props: MotionProps) {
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
