import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, utils } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dots,
  duration,
  status,
}) => {
  const c = utils.parseColor("#73cdea");
  status(String(c));
  animate(dots, { backgroundColor: "#73cdea", duration });
};
export function AnimeUtilitiesParsecolor(props: MotionProps) {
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
