import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createAnimatable } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  action,
}) => {
  const list = dots.map((el, i) =>
    createAnimatable(el, { x: (duration * (i + 1)) / 3 }),
  );
  const slide = (x: number) => list.forEach((item) => item.x(x));
  slide(distance);
  action("返回", () => slide(0));
  action("前进", () => slide(distance));
};
export function AnimeAnimatableAnimatableSettingsDuration(props: MotionProps) {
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
