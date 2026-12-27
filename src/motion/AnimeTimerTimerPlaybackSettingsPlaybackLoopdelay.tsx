import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimer } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  duration,
}) => {
  const a = createTimer({
    duration,
    loop: 1,
    loopDelay: 650,
    onUpdate: (self) => {
      dot.textContent = String(Math.round(self.currentTime));
      root.querySelector("progress")!.value = self.progress;
    },
  });
};
export function AnimeTimerTimerPlaybackSettingsPlaybackLoopdelay(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-clock">
        <strong data-dot>0</strong>
        <small> MS</small>
        <progress max="1" value="0" />
      </div>
    </Stage>
  );
}
