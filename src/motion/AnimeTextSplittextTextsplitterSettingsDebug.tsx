import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, splitText, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const split = splitText(dot, {
    lines: true,
    words: true,
    chars: true,
    debug: true,
  });
  animate(split.chars, {
    y: ["100%", "0%"],
    opacity: [0, 1],
    rotate: [-8, 0],
    duration,
    delay: stagger(48, { from: "first" }),
  });
};
export function AnimeTextSplittextTextsplitterSettingsDebug(
  props: MotionProps,
) {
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
