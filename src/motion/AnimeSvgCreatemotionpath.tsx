import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createMotionPath, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  duration,
}) => {
  const [path, target] = Array.from(root.querySelectorAll("path"));
  const point = root.querySelector("rect")!;
  animate(point, { ...createMotionPath(path), duration, ease: "linear" });
};
export function AnimeSvgCreatemotionpath(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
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
      </svg>
    </Stage>
  );
}
