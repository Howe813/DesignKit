import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import {
  animate,
  createTimeline,
  spring,
  stagger,
  utils,
  scrambleText,
} from "animejs";
const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  root,
  dots,
  dot,
  distance,
  duration,
  variant,
  status,
  action,
  signal,
}) => {
  const cursor = root.querySelector("input")!;
  const a = createTimeline({
    defaults: { duration, ease: "inOutQuad" },
    onUpdate: (t) => {
      cursor.value = String(t.progress * 1000);
      status(
        Math.round(t.currentTime) + " / " + Math.round(t.duration) + " ms",
      );
    },
  });
  switch (variant) {
    case "缩放":
      a.add(dots, { scale: [0.4, 1.3, 1] });
      break;
    case "色彩":
      a.add(dots, { backgroundColor: ["#765fe2", "#f58a59", "#2ab7aa"] });
      break;
    case "旋转":
      a.add(dots, { rotate: "1turn" });
      break;
    case "关键帧":
      a.add(dots, {
        keyframes: [
          { x: distance * 0.4, rotate: 155 },
          { x: 0, rotate: 0 },
          { x: distance, rotate: 270 },
        ],
      });
      break;
    case "函数值":
      a.add(dots, { x: (_, i) => distance / ((i ?? 0) + 1) });
      break;
    case "文字":
      dot.style.width = "100%";
      dot.textContent = "STUDIO";
      a.add(dot, { innerHTML: scrambleText({ text: "DESIGN KIT", duration }) });
      break;
    case "移动子轨":
      dots.forEach((el, i) => a.add(el, { x: distance }, (i * duration) / 3));
      break;
    case "拉伸子轨":
      dots.forEach((el, i) =>
        a.add(el, { x: distance, duration: (duration * (i + 1)) / 3 }, 0),
      );
      break;
    case "弹簧":
      a.add(dots, {
        x: distance * 0.72,
        ease: spring({ duration, bounce: 0.55 }),
      });
      break;
    case "交错":
      a.add(dots, { rotate: 180, x: distance, delay: stagger(180) });
      break;
    case "随机":
      a.add(dots, {
        x: () => utils.random(0, distance),
        rotate: () => utils.random(0, 320),
      });
      break;
    case "继承默认值":
      a.add(dot, { x: distance }).add(dots[1], { rotate: 270 }, 0);
      break;
    default:
      a.add(dots, { x: distance, ease: "linear" });
  }
  cursor.addEventListener(
    "input",
    () => a.pause().seek((+cursor.value * a.duration) / 1000),
    { signal },
  );
  action("暂停", () => a.pause());
  action("继续", () => a.resume());
  action("反向", () => a.reverse());
};
export function AnimeTimelineStudio(props: MotionProps) {
  return (
    <Stage
      {...props}
      choices={[
        "位置",
        "缩放",
        "色彩",
        "旋转",
        "关键帧",
        "继承默认值",
        "函数值",
        "文字",
        "移动子轨",
        "拉伸子轨",
        "弹簧",
        "交错",
        "随机",
      ]}
      draw={draw}
    >
      <div className="dk-runway">
        {[0, 1, 2].map((i) => (
          <i data-dot key={i} />
        ))}
        <input
          aria-label="时间轴进度"
          type="range"
          min="0"
          max="1000"
          defaultValue="0"
        />
      </div>
    </Stage>
  );
}
