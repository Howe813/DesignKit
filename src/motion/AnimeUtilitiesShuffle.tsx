import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  animate(utils.shuffle([...dots]), {
    x: distance,
    delay: stagger(320),
    duration,
  });
};
export function AnimeUtilitiesShuffle(props: MotionProps) {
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
