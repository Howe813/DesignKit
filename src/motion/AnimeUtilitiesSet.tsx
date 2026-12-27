import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
}) => {
  utils.set(dots, { borderRadius: "50%", x: stagger(30) });
  animate(dots, { x: distance, duration });
};
export function AnimeUtilitiesSet(props: MotionProps) {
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
