import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  status,
}) => {
  animate(dots, {
    x: distance,
    scale: 0.65,
    duration,
    onComplete: (a) => {
      utils.cleanInlineStyles(a);
      status("已清除");
    },
  });
};
export function AnimeUtilitiesCleanInlineStyles(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
