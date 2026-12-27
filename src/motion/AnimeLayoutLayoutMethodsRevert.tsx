import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  action,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, { duration });
  const change = () => {
    box.style.flexDirection = "column";
    box.style.alignItems = "flex-end";
  };
  const play = () => {
    a.update(change);
  };
  play();
  action("revert", () => a.revert());
};
export function AnimeLayoutLayoutMethodsRevert(props: MotionProps) {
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
