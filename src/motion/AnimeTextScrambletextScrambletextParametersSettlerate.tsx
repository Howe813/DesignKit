import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, scrambleText } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({ dot, variant }) => {
  animate(dot, { innerHTML: scrambleText({ settleRate: +variant }) });
};
export function AnimeTextScrambletextScrambletextParametersSettlerate(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={["5", "30", "60"]} draw={draw}>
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
