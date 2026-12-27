import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  status,
  action,
}) => {
  const a = animate(dots, {
    duration,
    loop: 1,
    alternate: true,
    x: () => distance,
    rotate: 270,
  });
  action("alternate", () => {
    a.alternate();
    status("alternate ✓");
  });
  action("播放", () => a.resume());
  action("暂停", () => a.pause());
};
export function AnimeAnimationAnimationMethodsAlternate(props: MotionProps) {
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
