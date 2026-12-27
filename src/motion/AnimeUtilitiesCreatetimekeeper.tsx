import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  distance,
  duration,
  action,
}) => {
  const play = utils.keepTime(() =>
    animate(dot, { rotate: 360, x: distance, duration }),
  );
  play();
  action("保留时间", () => {
    play();
  });
};
export function AnimeUtilitiesCreatetimekeeper(props: MotionProps) {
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
