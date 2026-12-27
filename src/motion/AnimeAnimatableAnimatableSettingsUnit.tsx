import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createAnimatable } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  duration,
  variant,
  action,
  signal,
}) => {
  const rad = variant !== "deg",
    a = createAnimatable(dot, {
      rotate: { unit: rad ? "rad" : "deg", duration, ease: "outQuad" },
    });
  const move = (p: number) => a.rotate(p * (rad ? Math.PI * 2 : 360));
  move(0.75);
  root.addEventListener(
    "pointermove",
    (e) =>
      move((e.clientX - root.getBoundingClientRect().left) / root.clientWidth),
    { signal },
  );
  action("半圈", () => move(0.5));
  action("归零", () => move(0));
};
export function AnimeAnimatableAnimatableSettingsUnit(props: MotionProps) {
  return (
    <Stage {...props} choices={["rad", "deg"]} draw={draw}>
      <div className="dk-runway">
        <i data-dot />
      </div>
    </Stage>
  );
}
