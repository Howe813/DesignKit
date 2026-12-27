import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, waapi } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  action,
}) => {
  const a = waapi.animate(dots, {
    duration,
    x: distance * 0.75,
    rotate: 200,
    width: 52,
    height: 40,
  });
  action("暂停", () => a.pause());
  action("播放", () => a.play());
};
export function AnimeWebAnimationApiImprovementsToTheWebAnimationApiDefaultUnits(
  props: MotionProps,
) {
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
