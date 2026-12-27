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
    ease: "inOutExpo",
  });
  action("暂停", () => a.pause());
  action("播放", () => a.play());
  const native = dot.animate(
    { transform: ["translateX(0px)", "translateX(" + distance + "px)"] },
    { duration, fill: "both", easing: "ease-in-out" },
  );
  dispose(() => native.cancel());
  status("上轨原生 · 下轨 Anime.js");
};
export function AnimeWebAnimationApiApiDifferencesWithNativeWaapiEasing(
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
