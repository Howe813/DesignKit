import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, scrambleText } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  variant,
}) => {
  animate(dot, { innerHTML: scrambleText({ duration, chars: variant }) });
};
export function AnimeTextScrambletextScrambletextParametersChars(
  props: MotionProps,
) {
  return (
    <Stage
      {...props}
      choices={[
        "numbers",
        "blocks",
        "shades",
        "symbols",
        "braille",
        "uppercase",
        "lowercase",
        "A-Z",
      ]}
      draw={draw}
    >
      <strong
        data-dot
        style={{
          fontSize: "clamp(18px,4vw,34px)",
          overflowWrap: "anywhere",
          maxWidth: "94%",
        }}
      >
        MOTION LAB
      </strong>
    </Stage>
  );
}
