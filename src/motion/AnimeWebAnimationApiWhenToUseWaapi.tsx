import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils, waapi } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  status,
}) => {
  animate(dot, { x: distance, duration, modifier: utils.snap(16) });
  waapi.animate(dots.slice(1), { x: distance, duration });
  status("上轨 JS 步进 · 下轨 WAAPI");
};
export function AnimeWebAnimationApiWhenToUseWaapi(props: MotionProps) {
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
