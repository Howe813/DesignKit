import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, linear, cubicBezier } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
}) => {
  const ease =
    variant === "回拉"
      ? cubicBezier(0.4, -0.3, 0.6, 1.3)
      : variant === "加速"
        ? cubicBezier(0.5, 0, 0.9, 0.3)
        : cubicBezier(0.1, 0.7, 0.5, 1);
  animate(dot, { x: distance, rotate: 270, ease, duration });
  animate(dots[1], { x: distance, ease: "linear", duration });
  animate(dots[2], { x: distance, rotate: 270, ease: "inOutQuad", duration });
  status("上轨 · " + variant + " / 中轨 · linear");
};
export function AnimeEasingsCubicBezierEasing(props: MotionProps) {
  return (
    <Stage {...props} choices={["加速", "减速", "回拉"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
