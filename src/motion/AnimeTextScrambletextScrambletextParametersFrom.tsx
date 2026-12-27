import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, scrambleText } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  variant,
}) => {
  animate(dot, {
    innerHTML: scrambleText({
      duration,
      from: variant as "center" | "left" | "right" | "random" | "auto",
    }),
  });
};
export function AnimeTextScrambletextScrambletextParametersFrom(
  props: MotionProps,
) {
  return (
    <Stage
      {...props}
      choices={["center", "left", "right", "random", "auto"]}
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
