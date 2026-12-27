import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  const rnd = utils.createSeededRandom(80);
  animate(dots, { x: () => rnd(20, distance), duration });
};
export function AnimeUtilitiesCreateseededrandom(props: MotionProps) {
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
