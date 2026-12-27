import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, spring, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
}) => {
  const ease = spring(
    variant === "短弹"
      ? { duration: 500, bounce: 0.15 }
      : variant === "长弹"
        ? { duration, bounce: 0.3 }
        : variant === "阻尼 14"
          ? { stiffness: 90, damping: 14 }
          : variant === "刚度"
            ? { stiffness: 260 }
            : variant === "阻尼"
              ? { damping: 5 }
              : variant === "质量"
                ? { mass: 3 }
                : { duration, bounce: 0.65 },
  );
  animate(dot, { x: distance, rotate: 270, ease, duration });
  animate(dots[1], { x: distance, ease: "linear", duration });
  animate(dots[2], { x: distance, rotate: 270, ease: "inOutQuad", duration });
  status("上轨 · " + variant + " / 中轨 · linear");
};
export function AnimeEasingsSpring(props: MotionProps) {
  return (
    <Stage
      {...props}
      choices={["弹性", "刚度", "阻尼", "质量", "短弹", "长弹", "阻尼 14"]}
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
