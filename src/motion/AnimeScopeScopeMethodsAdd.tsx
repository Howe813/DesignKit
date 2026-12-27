import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dots,
  distance,
  duration,
  status,
  action,
}) => {
  const a = createScope({ root });
  let count = 0;
  a.add(() => {
    status("构造 " + ++count);
    animate(dots, { x: distance, delay: stagger(90), duration });
    return () => status("已清理");
  });
  action("重建", () => a.refresh());
  action("清理", () => a.revert());
};
export function AnimeScopeScopeMethodsAdd(props: MotionProps) {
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
