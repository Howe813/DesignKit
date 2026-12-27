import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimer } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  duration,
  variant,
  status,
}) => {
  const a = createTimer({
    duration,
    muted: variant === "静音",
    onUpdate: (self) => {
      dot.textContent = String(Math.round(self.currentTime));
      root.querySelector("progress")!.value = self.progress;
    },
  });
  status(variant === "静音" ? "保留计时 · 不写入" : "正常输出");
};
export function AnimeTimerTimerPlaybackSettingsMuted(props: MotionProps) {
  return (
    <Stage {...props} choices={["静音", "正常"]} draw={draw}>
      <div className="dk-clock">
        <strong data-dot>0</strong>
        <small> MS</small>
        <progress max="1" value="0" />
      </div>
    </Stage>
  );
}
