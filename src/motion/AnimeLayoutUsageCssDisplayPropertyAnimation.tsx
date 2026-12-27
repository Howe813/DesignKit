import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  variant,
}) => {
  const box = dot.parentElement!;
  const a = createLayout(box, { duration });
  const change = () => {
    if (variant === "none") {
      dot.style.display = "none";
      return;
    }
    if (variant.startsWith("grid")) {
      box.style.display = "grid";
      box.style.gridTemplateColumns =
        variant === "grid-2" ? "auto auto" : "auto";
      box.style.alignContent = "center";
    } else
      box.style.flexDirection =
        variant === "flex-col"
          ? "column"
          : variant === "flex-row-reverse"
            ? "row-reverse"
            : "row";
  };
  if (variant === "flex-row") box.style.flexDirection = "column";
  const play = () => {
    a.update(change);
  };
  play();
};
export function AnimeLayoutUsageCssDisplayPropertyAnimation(
  props: MotionProps,
) {
  return (
    <Stage
      {...props}
      choices={[
        "flex-row",
        "grid-1",
        "flex-col",
        "none",
        "grid-2",
        "flex-row-reverse",
      ]}
      draw={draw}
    >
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
