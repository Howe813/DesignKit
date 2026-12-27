import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, createScope } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dots,
  distance,
  duration,
  status,
}) => {
  const a = createScope({
    root,
    mediaQueries: { narrow: "(max-width:599px)" },
  });
  a.add(() => {
    const small = a.matches.narrow;
    status(small ? "窄屏" : "宽屏");
    animate(dots, {
      rotate: small ? 90 : 270,
      x: small ? distance * 0.6 : distance,
      duration,
    });
  });
};
export function AnimeScopeScopeParametersMediaqueries(props: MotionProps) {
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
