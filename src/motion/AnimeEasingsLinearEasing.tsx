import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
}) => {
  const ease =
    variant === "折返"
      ? linear(0, "1 25%", 0, 1)
      : variant === "停顿"
        ? linear(0, 0, 0.5, 0.5, 1, 1)
        : linear(1, "0 25%", 1, 0);
  animate(dot, { x: distance, rotate: 270, ease, duration });
  animate(dots[1], { x: distance, ease: "linear", duration });
  animate(dots[2], { x: distance, rotate: 270, ease: "inOutQuad", duration });
  status("上轨 · " + variant + " / 中轨 · linear");
};
export function AnimeEasingsLinearEasing(props: MotionProps) {
  return (
    <Stage {...props} choices={["折返", "停顿", "反向折线"]} draw={draw}>
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
