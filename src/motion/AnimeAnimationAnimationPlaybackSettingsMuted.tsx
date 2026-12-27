import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  variant,
  status,
}) => {
  const a = animate(dots, {
    duration,
    muted: variant === "静音",
    x: () => distance,
    rotate: 270,
  });
  status(variant === "静音" ? "保留计时 · 不写入" : "正常输出");
};
export function AnimeAnimationAnimationPlaybackSettingsMuted(
  props: MotionProps,
) {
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
