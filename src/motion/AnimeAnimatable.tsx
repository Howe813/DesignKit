import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createAnimatable } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  distance,
  duration,
  status,
  action,
  signal,
}) => {
  const a = createAnimatable(dot, {
    x: { duration },
    rotate: duration,
    y: duration,
  });
  const move = (v: number) => {
    a.x(v);
    a.rotate(v);
    a.y(Math.sin(v / 30) * 52);
    status("x = " + Math.round(Number(a.x())));
  };
  move(distance);
  root.addEventListener(
    "pointermove",
    (e) =>
      move(
        Math.max(
          0,
          Math.min(
            distance,
            e.clientX - root.getBoundingClientRect().left - 35,
          ),
        ),
      ),
    { signal },
  );
  action("居中", () => move(distance / 2));
  action("读取 x", () => status(String(a.x())));
};
export function AnimeAnimatable(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-runway">
        <i data-dot />
      </div>
    </Stage>
  );
}
