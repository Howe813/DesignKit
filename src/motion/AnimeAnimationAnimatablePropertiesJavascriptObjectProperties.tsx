import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const mass = { kg: 0 };
  animate(mass, {
    kg: 375,
    duration,
    modifier: Math.round,
    onRender: () => {
      dot.textContent = mass.kg + " kg";
    },
  });
};
export function AnimeAnimationAnimatablePropertiesJavascriptObjectProperties(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <strong data-dot>0 kg</strong>
    </Stage>
  );
}
