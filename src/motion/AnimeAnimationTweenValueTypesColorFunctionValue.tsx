import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
  variant,
}) => {
  animate(dots, {
    backgroundColor:
      variant === "HSL"
        ? "hsl(340,80%,54%)"
        : variant === "RGB"
          ? "rgb(240,108,121)"
          : "hsl(250,74%,70%)",
    duration,
  });
};
export function AnimeAnimationTweenValueTypesColorFunctionValue(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["HSL", "RGB", "色相偏移"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
