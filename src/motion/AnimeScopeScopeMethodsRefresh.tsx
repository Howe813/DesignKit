import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dots,
  duration,
  status,
  action,
}) => {
  let i = 0;
  const a = createScope({ root });
  a.add(() => {
    animate(dots, {
      scale: [0.1, 1],
      rotate: 360,
      delay: stagger(110, { from: i++ % 2 ? "first" : "last" }),
      duration,
    });
    status("构建 " + i);
  });
  action("刷新", () => a.refresh());
};
export function AnimeScopeScopeMethodsRefresh(props: MotionProps) {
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
