import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  let last = 0;
  const counter = { v: 0 };
  animate(counter, {
    v: 100,
    duration,
    ease: "linear",
    onUpdate: () => {
      const { v } = counter;
      const value = utils.padStart(Math.round(v), 5, "0");
      last = Number(value);
      dot.textContent =
        typeof value === "number"
          ? String(+Number(value).toFixed(4))
          : String(value);
      dot.style.transform = "rotate(" + last * 0.25 + "deg)";
    },
  });
};
export function AnimeUtilitiesPadStart(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <strong data-dot>000</strong>
    </Stage>
  );
}
