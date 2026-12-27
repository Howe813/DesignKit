import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimer } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  duration,
  variant,
}) => {
  duration = +variant;
  const a = createTimer({
    duration: duration * 1.6,
    onUpdate: (self) => {
      dot.textContent = String(Math.round(self.currentTime));
      root.querySelector("progress")!.value = self.progress;
    },
  });
};
export function AnimeTimerTimerPlaybackSettingsDuration(props: MotionProps) {
  return (
    <Stage {...props} choices={["500", "1400", "2400"]} draw={draw}>
      <div className="dk-clock">
        <strong data-dot>0</strong>
        <small> MS</small>
        <progress max="1" value="0" />
      </div>
    </Stage>
  );
}
