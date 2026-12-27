import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dots,
  duration,
  action,
}) => {
  const a = createScope({ root });
  a.add(() => {
    animate(dots, {
      scale: 0.6,
      opacity: 0.4,
      rotate: 180,
      duration,
      delay: stagger(150),
    });
  });
  action("还原", () => a.revert());
};
export function AnimeScopeScopeMethodsRevert(props: MotionProps) {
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
