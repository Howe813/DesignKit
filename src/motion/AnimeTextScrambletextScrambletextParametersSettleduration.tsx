import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, scrambleText } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({ dot, variant }) => {
  animate(dot, { innerHTML: scrambleText({ settleDuration: +variant }) });
};
export function AnimeTextScrambletextScrambletextParametersSettleduration(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["100", "300", "1000"]} draw={draw}>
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
