import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, splitText, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  action,
}) => {
  const split = splitText(dot, { lines: true, chars: true });
  split.addEffect(() =>
    animate(split.chars, {
      y: [24, 0],
      opacity: [0, 1],
      delay: stagger(130),
      duration,
    }),
  );
  action("重新分行", () => split.refresh());
};
export function AnimeTextSplittextTextsplitterMethodsAddeffect(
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
