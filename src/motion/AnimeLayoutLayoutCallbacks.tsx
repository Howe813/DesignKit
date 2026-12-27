import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  status,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, {
    duration,
    onBegin: () => status("布局开始"),
    onUpdate: (t) => status(Math.round(t.progress * 100) + "%"),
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
export function AnimeLayoutLayoutCallbacks(props: MotionProps) {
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
