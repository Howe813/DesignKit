import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, splitText, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const split = splitText(dot, { chars: true });
  animate(split.chars, {
    y: ["100%", "0%"],
    opacity: [0, 1],
    rotate: [-90, 0],
    loop: 1,
    alternate: true,
    duration,
    delay: stagger(48, { from: "first" }),
  });
};
export function AnimeAnimation(props: MotionProps) {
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
