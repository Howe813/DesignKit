import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, {
    duration,
    enterFrom: { transform: "scale(.2)", opacity: 0 },
  });
  const change = () => {
    box.append(dot.cloneNode(true));
  };
  const play = () => {
    a.update(change);
  };
  play();
};
export function AnimeLayoutUsageEnterLayoutAnimation(props: MotionProps) {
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
