import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, { duration });
  const change = () => {
    box.style.flexDirection = "column";
    box.style.alignItems = "flex-end";
  };
  const play = () => {
    a.record();
    change();
    a.animate({ ease: "outBounce", duration });
  };
  play();
};
export function AnimeLayoutLayoutMethodsAnimate(props: MotionProps) {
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
