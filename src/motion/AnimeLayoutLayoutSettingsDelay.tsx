import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  variant,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, { duration, delay: +variant });
  const change = () => {
    box.style.flexDirection = "column";
    box.style.alignItems = "flex-end";
  };
  const play = () => {
    a.update(change);
  };
  play();
};
export function AnimeLayoutLayoutSettingsDelay(props: MotionProps) {
  return (
    <Stage {...props} choices={["0", "400", "1000"]} draw={draw}>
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
