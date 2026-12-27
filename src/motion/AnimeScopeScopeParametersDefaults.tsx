import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  distance,
  duration,
  action,
}) => {
  const a = createScope({ root, defaults: { duration, ease: "inOutBack" } });
  a.add(() => {
    animate(".dk-runway i", { x: distance, rotate: 270, delay: stagger(120) });
  });
  action("刷新", () => a.refresh());
  action("还原", () => a.revert());
};
export function AnimeScopeScopeParametersDefaults(props: MotionProps) {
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
