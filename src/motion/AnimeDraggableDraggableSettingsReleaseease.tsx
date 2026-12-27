import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createDraggable, spring } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  distance,
  variant,
  action,
  signal,
}) => {
  const box = dot.parentElement!;
  const a = createDraggable(dot, {
    container: box,
    releaseEase:
      variant === "outElastic"
        ? "outElastic"
        : spring({ stiffness: 150, damping: 15 }),
  });
  dot.addEventListener(
    "keydown",
    (e) => {
      if (!e.key.startsWith("Arrow")) return;
      e.preventDefault();
      if (e.key === "ArrowLeft" || e.key === "ArrowRight")
        a.setX(
          Math.min(
            box.clientWidth - dot.offsetWidth,
            Math.max(0, a.x + (e.key === "ArrowLeft" ? -24 : 24)),
          ),
        );
      else
        a.setY(
          Math.min(
            box.clientHeight - dot.offsetHeight,
            Math.max(0, a.y + (e.key === "ArrowUp" ? -24 : 24)),
          ),
        );
    },
    { signal },
  );
  action("移动", () => {
    a.setX(distance * 0.45);
    a.setY(62);
  });
  action("归位", () => a.reset());
};
export function AnimeDraggableDraggableSettingsReleaseease(props: MotionProps) {
  return (
    <Stage {...props} choices={["outElastic", "spring"]} draw={draw}>
      <div className="dk-drag">
        <button type="button" data-dot aria-label="拖动或按方向键">
          ✥
        </button>
        <b>拖动 · 方向键</b>
      </div>
    </Stage>
  );
}
