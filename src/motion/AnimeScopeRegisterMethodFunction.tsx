import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  distance,
  duration,
  action,
}) => {
  const a = createScope({ root });
  a.add("slide", () => {
    animate(dot, { x: [0, distance], duration });
  });
  action("调用 slide", () => a.methods.slide());
};
export function AnimeScopeRegisterMethodFunction(props: MotionProps) {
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
