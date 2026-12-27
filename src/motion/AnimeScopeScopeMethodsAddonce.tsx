import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dots,
  dot,
  distance,
  duration,
  status,
  action,
}) => {
  const a = createScope({ root });
  let n = 0,
    m = 0;
  a.addOnce(() => {
    n++;
    animate(dot, { rotate: 250, duration });
  });
  a.add(() => {
    status("addOnce " + n + " / add " + ++m);
    animate(dots[1], { x: distance, duration });
  });
  action("刷新", () => a.refresh());
};
export function AnimeScopeScopeMethodsAddonce(props: MotionProps) {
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
