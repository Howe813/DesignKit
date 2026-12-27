import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createAnimatable, utils } from "animejs";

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
      rotate: {
        unit: rad ? "rad" : "deg",
        duration,
        ease: "outQuad",
        modifier:
          variant === "角度吸附" ? utils.snap(Math.PI / 10) : Math.round,
      },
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
export function AnimeAnimatableAnimatableSettingsModifier(props: MotionProps) {
  return (
    <Stage {...props} choices={["角度吸附", "整数"]} draw={draw}>
      <div className="dk-runway">
        <i data-dot />
      </div>
    </Stage>
  );
}
