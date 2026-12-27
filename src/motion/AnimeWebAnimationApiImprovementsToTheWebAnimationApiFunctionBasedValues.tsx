import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, waapi, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  action,
}) => {
  const a = waapi.animate(dots, {
    duration,
    x: (_, i) => distance / (i + 1),
    rotate: stagger(120),
    delay: stagger(90),
  });
  action("暂停", () => a.pause());
  action("播放", () => a.play());
};
export function AnimeWebAnimationApiImprovementsToTheWebAnimationApiFunctionBasedValues(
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
