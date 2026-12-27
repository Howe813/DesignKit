import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, scrambleText } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  status,
}) => {
  animate(dot, {
    innerHTML: scrambleText({
      duration,
      onChange: (_, p) => status(Math.round(p * 100) + "%"),
    }),
  });
};
export function AnimeTextScrambletextScrambletextCallbacksOnchange(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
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
