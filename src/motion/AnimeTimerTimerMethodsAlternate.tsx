import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createTimer } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  duration,
  status,
  action,
}) => {
  const a = createTimer({
    duration,
    loop: 1,
    alternate: true,
    onUpdate: (self) => {
      dot.textContent = String(Math.round(self.currentTime));
      root.querySelector("progress")!.value = self.progress;
    },
  });
  action("alternate", () => {
    a.alternate();
    status("alternate ✓");
  });
  action("播放", () => a.resume());
  action("暂停", () => a.pause());
};
export function AnimeTimerTimerMethodsAlternate(props: MotionProps) {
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
