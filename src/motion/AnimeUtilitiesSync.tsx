import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  status,
  action,
  dispose,
}) => {
  const a = animate(dots, { x: distance, duration });
  action("帧同步", () => {
    const timer = utils.sync(() => status(Math.round(a.currentTime) + " ms"));
    dispose(() => timer.revert());
  });
};
export function AnimeUtilitiesSync(props: MotionProps) {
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
