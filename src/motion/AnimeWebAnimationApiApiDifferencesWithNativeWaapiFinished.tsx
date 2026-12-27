import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, waapi } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  status,
  action,
  dispose,
}) => {
  const a = waapi.animate(dots.slice(1), {
    duration,
    x: distance,
    rotate: 270,
  });
  action("暂停", () => a.pause());
  action("播放", () => a.play());
  a.then(() => status("已完成"));
  const native = dot.animate(
    { transform: ["translateX(0px)", "translateX(" + distance + "px)"] },
    { duration, fill: "both" },
  );
  dispose(() => native.cancel());
  status("上轨原生 · 下轨 Anime.js");
  native.finished.then(
    () => status("原生已完成"),
    () => {},
  );
};
export function AnimeWebAnimationApiApiDifferencesWithNativeWaapiFinished(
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
