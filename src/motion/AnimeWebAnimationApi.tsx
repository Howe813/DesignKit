import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, splitText, waapi, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const split = splitText(dot, { chars: true });
  waapi.animate(split.chars, {
    translate: ["0 30px", "0 0px"],
    opacity: [0, 1],
    duration,
    delay: stagger(42),
  });
};
export function AnimeWebAnimationApi(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <strong data-dot>
        DESIGN KIT
        <br />
        Motion Studio
      </strong>
    </Stage>
  );
}
