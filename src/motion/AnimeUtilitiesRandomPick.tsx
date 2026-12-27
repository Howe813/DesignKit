import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  animate(dots, {
    x: distance,
    background: () => utils.randomPick(["#ec675c", "#49a3e6", "#4cd4a2"]),
    duration,
  });
};
export function AnimeUtilitiesRandomPick(props: MotionProps) {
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
