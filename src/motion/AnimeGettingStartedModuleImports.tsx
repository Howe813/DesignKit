import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, splitText, waapi, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  action,
}) => {
  const split = splitText(dot, { chars: true });
  const a = waapi.animate(split.chars, {
    opacity: [0, 1],
    duration: 350,
    delay: stagger(58),
  });
  action("反向", () => a.reverse());
};
export function AnimeGettingStartedModuleImports(props: MotionProps) {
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
