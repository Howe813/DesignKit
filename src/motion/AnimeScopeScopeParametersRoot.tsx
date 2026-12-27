import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  distance,
  duration,
  action,
}) => {
  const a = createScope({ root: dot.parentElement! });
  a.add(() => {
    animate("i", { x: distance, rotate: 240, duration, delay: stagger(100) });
  });
  action("还原", () => a.revert());
};
export function AnimeScopeScopeParametersRoot(props: MotionProps) {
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
