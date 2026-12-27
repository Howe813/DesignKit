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
  const ease = variant;
  animate(dot, { x: distance, rotate: 270, ease, duration });
  animate(dots[1], { x: distance, ease: "linear", duration });
  animate(dots[2], { x: distance, rotate: 270, ease: "inOutQuad", duration });
  status("上轨 · " + variant + " / 中轨 · linear");
};
export function AnimeEasingsBuiltInEases(props: MotionProps) {
  return (
    <Stage
      {...props}
      choices={[
        "linear",
        "none",
        "in",
        "inQuad",
        "inCubic",
        "inQuart",
        "inQuint",
        "inSine",
        "inCirc",
        "inExpo",
        "inBounce",
        "inBack",
        "inElastic",
        "out",
        "outQuad",
        "outCubic",
        "outQuart",
        "outQuint",
        "outSine",
        "outCirc",
        "outExpo",
        "outBounce",
        "outBack",
        "outElastic",
        "inOut",
        "inOutQuad",
        "inOutCubic",
        "inOutQuart",
        "inOutQuint",
        "inOutSine",
        "inOutCirc",
        "inOutExpo",
        "inOutBounce",
        "inOutBack",
        "inOutElastic",
        "outIn",
        "outInQuad",
        "outInCubic",
        "outInQuart",
        "outInQuint",
        "outInSine",
        "outInCirc",
        "outInExpo",
        "outInBounce",
        "outInBack",
        "outInElastic",
        "inOut(3)",
      ]}
      draw={draw}
    >
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
      </div>
    </Stage>
  );
}
