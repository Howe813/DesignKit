import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, scrambleText } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  variant,
}) => {
  animate(dot, {
    innerHTML: scrambleText({ override: false, duration, ease: variant }),
  });
};
export function AnimeTextScrambletextScrambletextParametersEase(
  props: MotionProps,
) {
  return (
    <Stage
      {...props}
      choices={["inOutExpo", "outElastic", "linear"]}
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
