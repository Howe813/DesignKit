import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, waapi, spring } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  distance,
  duration,
  dispose,
}) => {
  const a = dot.animate(
    {
      transform: [
        "translateX(0)",
        "translateX(" + distance + "px) rotate(180deg)",
      ],
    },
    {
      duration,
      easing: waapi.convertEase(spring({ bounce: 0.55 }).ease),
      fill: "forwards",
    },
  );
  dispose(() => a.cancel());
};
export function AnimeWebAnimationApiWaapiConvertease(props: MotionProps) {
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
