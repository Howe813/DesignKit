import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, splitText, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  status,
}) => {
  const split = splitText(dot, { chars: true, includeSpaces: true });
  animate(split.chars, {
    y: ["100%", "0%"],
    opacity: [0, 1],
    rotate: [-8, 0],
    duration,
    delay: stagger(48, { from: "first" }),
  });
  status(split.chars.length + " 个字符 · 包括空格");
};
export function AnimeTextSplittextTextsplitterSettingsIncludespaces(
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
