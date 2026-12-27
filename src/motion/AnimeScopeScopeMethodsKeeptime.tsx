import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  distance,
  duration,
  action,
}) => {
  const a = createScope({ root });
  const run = utils.keepTime(() =>
    animate(dot, { x: distance, rotate: 270, duration }),
  );
  a.add(() => {
    run();
  });
  action("重建并保留进度", () => a.refresh());
};
export function AnimeScopeScopeMethodsKeeptime(props: MotionProps) {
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
