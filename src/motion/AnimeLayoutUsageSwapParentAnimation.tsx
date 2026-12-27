import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, { duration });
  const change = () => {
    box.lastElementChild!.append(dot);
  };
  const play = () => {
    a.update(change);
  };
  play();
};
export function AnimeLayoutUsageSwapParentAnimation(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-pieces">
        {["01", "02", "03", "04"].map((s) => (
          <i data-dot key={s}>
            {s}
          </i>
        ))}
        <div
          className="dk-pocket"
          style={{
            width: 64,
            height: 78,
            border: "2px dashed var(--dk-outline)",
            display: "grid",
            placeItems: "center",
          }}
        />
      </div>
    </Stage>
  );
}
