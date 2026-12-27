import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, morphTo } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  duration,
  variant,
}) => {
  const [path, target] = Array.from(root.querySelectorAll("path"));
  const point = root.querySelector("rect")!;
  point.remove();
  const [poly, to] = Array.from(root.querySelectorAll("polygon"));
  if (variant === "多边形") {
    path.remove();
    animate(poly, { points: morphTo(to), duration, alternate: true, loop: 1 });
    return;
  }
  poly.remove();
  animate(path, {
    d: morphTo(target),
    duration,
    ease: "inOutCirc",
    alternate: true,
    loop: 1,
  });
};
export function AnimeSvgMorphto(props: MotionProps) {
  return (
    <Stage {...props} choices={["曲线", "多边形"]} draw={draw}>
      <svg viewBox="0 0 320 130">
        <path
          d="M22 80 C85 -75 210 205 296 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path visibility="hidden" d="M22 70 Q80 154 160 50 T296 80" />
        <rect
          x="-8"
          y="-8"
          width="16"
          height="16"
          rx="4"
          fill="var(--dk-action)"
        />
        <polygon
          points="160,10 205,28 226,70 193,107 128,113 95,55"
          fill="currentColor"
        />
        <polygon
          visibility="hidden"
          points="160,5 174,43 224,50 194,75 204,120 160,90 115,119 124,73 88,52 140,43"
        />
      </svg>
    </Stage>
  );
}
