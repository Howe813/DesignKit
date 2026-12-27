import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout, stagger } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, {
    duration,
    delay: stagger(90, { from: "last" }),
  });
  const change = () => {
    box.style.flexDirection = "column";
    box.style.alignItems = "flex-end";
  };
  const play = () => {
    a.update(change);
  };
  play();
};
export function AnimeLayoutUsageStaggeredLayoutAnimation(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-pieces">
        {["01", "02", "03", "04"].map((s) => (
          <i data-dot key={s}>
            {s}
          </i>
        ))}
        <div className="dk-pocket" />
      </div>
    </Stage>
  );
}
