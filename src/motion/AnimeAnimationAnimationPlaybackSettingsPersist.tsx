import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  variant,
  status,
  action,
}) => {
  const a = animate(dots, {
    x: distance,
    duration,
    persist: variant === "true",
    onComplete: () => status("persist · " + variant),
  });
  action("倒放", () => a.reverse());
};
export function AnimeAnimationAnimationPlaybackSettingsPersist(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["true", "false"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
