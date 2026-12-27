import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  distance,
  duration,
  status,
}) => {
  animate(dot, {
    x: distance,
    duration,
    onUpdate: () => status(String(utils.get(dot, "x"))),
  });
};
export function AnimeUtilitiesGet(props: MotionProps) {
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
