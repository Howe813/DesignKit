import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { engine, animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  distance,
  duration,
  status,
  signal,
}) => {
  const a = animate(dots, {
    x: distance,
    rotate: 300,
    duration,
    alternate: true,
    loop: 3,
    onUpdate: (t) =>
      status(
        "后台暂停 " +
          engine.pauseOnDocumentHidden +
          " · " +
          Math.round(t.currentTime),
      ),
  });
  document.addEventListener(
    "visibilitychange",
    () => {
      if (!engine.pauseOnDocumentHidden)
        document.hidden ? a.pause() : a.resume();
    },
    { signal },
  );
};
export function AnimeEngineEngineParametersPauseondocumenthidden(
  props: MotionProps,
) {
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
