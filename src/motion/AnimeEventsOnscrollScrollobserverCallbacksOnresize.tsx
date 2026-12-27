import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, onScroll, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  distance,
  duration,
  status,
  action,
}) => {
  let ticks = 0;
  const box = root.querySelector<HTMLElement>(".dk-scroll")!,
    track = dot.parentElement!;

  const a = animate(dot, {
    autoplay: false,
    x: distance * 0.7,
    rotate: 360,
    duration,
    ease: "linear",
  });
  const watcher = onScroll({
    container: box,
    target: dot,
    axis: "y",
    enter: "bottom-=35 top",
    leave: "top+=35 bottom",
    repeat: true,
    debug: false,
    sync: true,
    onResize: () => status("onResize · " + ++ticks),
  }).link(a);
  action("前进", () => box.scrollBy({ top: 88, behavior: "smooth" }));
  action("返回", () => box.scrollTo(0, 0));
  action(
    "调整高度",
    () => (box.style.height = box.style.height ? "" : "138px"),
  );
};
export function AnimeEventsOnscrollScrollobserverCallbacksOnresize(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-scroll" tabIndex={0} aria-label="滚动测试区">
        <div>
          <span aria-hidden="true" className="dk-scroll-cue">
            向下滚动 ↓
          </span>
          <i data-dot>↓</i>
        </div>
      </div>
    </Stage>
  );
}
