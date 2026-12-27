import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, steps, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
}) => {
  const ease = steps(parseInt(variant), variant.endsWith("start"));
  animate(dot, { x: distance, rotate: 270, ease, duration });
  animate(dots[1], { x: distance, ease: "linear", duration });
  animate(dots[2], { x: distance, rotate: 270, ease: "inOutQuad", duration });
  status("上轨 · " + variant + " / 中轨 · linear");
};
export function AnimeEasingsStepsEasing(props: MotionProps) {
  return (
    <Stage {...props} choices={["4 end", "4 start", "8 end"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
