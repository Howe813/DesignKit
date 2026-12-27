import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { animate, onScroll, linear } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dot,
  duration,
  action,
}) => {
  const box = root.querySelector<HTMLElement>(".dk-scroll")!,
    track = dot.parentElement!;
  track.style.cssText = "width:300%;height:100%;padding:55px 0 0 85%";
  dot.textContent = "→";
  const a = animate(dot, {
    autoplay: false,
    y: 50,
    rotate: 360,
    duration,
    ease: "linear",
  });
  const watcher = onScroll({
    container: box,
    target: dot,
    axis: "x",
    enter: "bottom-=35 top",
    leave: "top+=35 bottom",
    repeat: true,
    debug: false,
    sync: true,
  }).link(a);
  action("前进", () =>
    box.scrollBy({ left: box.clientWidth * 0.38, behavior: "smooth" }),
  );
  action("返回", () => box.scrollTo(0, 0));
};
export function AnimeEventsOnscrollScrollobserverSettingsAxis(
  props: MotionProps,
) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-scroll" tabIndex={0} aria-label="滚动测试区">
        <div>
          <span aria-hidden="true" className="dk-scroll-cue">
            向右滚动 →
          </span>
          <i data-dot>↓</i>
        </div>
      </div>
    </Stage>
  );
}
