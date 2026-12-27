import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  distance,
  duration,
  status,
}) => {
  const data = { value: 0 };
  animate(data, {
    value: distance,
    duration,
    onRender: () => {
      dot.style.transform = "translateX(" + data.value + "px)";
      status(data.value.toFixed(2) + " px");
    },
  });
};
export function AnimeAnimationTargetsJavascriptObjects(props: MotionProps) {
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
