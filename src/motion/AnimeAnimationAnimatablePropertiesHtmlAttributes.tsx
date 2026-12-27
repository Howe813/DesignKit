import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  animate(dot, { value: 100, duration, modifier: Math.round });
};
export function AnimeAnimationAnimatablePropertiesHtmlAttributes(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <progress data-dot max="100" value="0" />
    </Stage>
  );
}
