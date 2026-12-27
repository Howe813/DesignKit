import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
  variant,
}) => {
  animate(dots, { scale: 0.32, duration });
  const a = animate(dots, {
    duration,
    scale: 1.5,
    delay: 280,
    composition: variant as "none" | "replace" | "blend",
  });
};
export function AnimeAnimationTweenParametersComposition(props: MotionProps) {
  return (
    <Stage {...props} choices={["none", "replace", "blend"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
