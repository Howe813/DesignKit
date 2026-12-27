import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  for (const el of dots) {
    el.style.transform = "translateX(var(--travel,0px))";
    el.style.borderRadius = "var(--corner,6px)";
    el.style.setProperty("--travel", "0px");
    el.style.setProperty("--corner", "6px");
  }
  const a = animate(dots, {
    duration,
    "--travel": distance + "px",
    "--corner": "50%",
  });
};
export function AnimeAnimationAnimatablePropertiesCssVariables(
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
