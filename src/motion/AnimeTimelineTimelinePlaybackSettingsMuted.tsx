import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimeline } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
}) => {
  const a = createTimeline({
    defaults: { duration: duration / 2 },
    muted: variant === "静音",
  })
    .add(dot, { x: () => distance, rotate: 180 })
    .add(dots[1], { x: distance, rotate: 180 }, "-=180")
    .add(dots[2], { x: distance, rotate: 180 }, "<<");
  status(variant === "静音" ? "保留计时 · 不写入" : "正常输出");
};
export function AnimeTimelineTimelinePlaybackSettingsMuted(props: MotionProps) {
  return (
    <Stage {...props} choices={["静音", "正常"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
