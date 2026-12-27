import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { engine, animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  status,
  action,
}) => {
  const a = animate(dots, {
    x: distance,
    rotate: 300,
    duration,
    autoplay: false,
  });
  let t = 0;
  action("步进", () => {
    a.seek((t = (t + 100) % duration));
    engine.update(performance.now());
    status(t + " ms");
  });
};
export function AnimeEngineEngineMethodsUpdate(props: MotionProps) {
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
