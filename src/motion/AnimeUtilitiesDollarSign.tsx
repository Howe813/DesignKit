import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  distance,
  duration,
}) => {
  animate(utils.$(".dk-runway i"), { rotate: 210, x: distance, duration });
};
export function AnimeUtilitiesDollarSign(props: MotionProps) {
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
