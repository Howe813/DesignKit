import React, { useState } from "react";
import { Code } from "./Code";
import rows from "./motion.json";
import * as components from "../src/motion/index";
import stage from "../src/motion/Stage.tsx?raw";
import css from "../src/styles.css?raw";
const raw = import.meta.glob<string>("../src/motion/Anime*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
import cn from "./motion-labels.json";
const active = rows.filter((r) => r.demo);
export const motionRows = active.map((r) => {
  const label = (cn as Record<string, string>)[r.title] || r.title;
  const section = r.id.includes("scrambletext-")
    ? "乱码"
    : r.id.includes("splittext-")
      ? "拆分"
      : r.id.includes("stagger-") && !label.includes("交错")
        ? "交错"
        : r.id.includes("tween-parameters-")
          ? "补间"
          : r.id.includes("playback-settings-")
            ? "播放"
            : "";
  const prefix = label.startsWith(section) ? "" : section;
  const hint =
    r.group === "拖拽"
      ? "拖动方块或聚焦后用方向键移动。"
      : r.group === "滚动触发"
        ? "在虚线框内滚动，或用前进与返回控制。"
        : r.group === "指针跟随"
          ? "移动指针或使用下方按钮试验。"
          : r.id.includes("-callbacks-")
            ? "触发对应事件，在控制栏查看回调。"
            : r.choices?.length
              ? "切换变体后，链接与用法代码同步更新。"
              : r.id.includes("-methods-")
                ? "播放时点击方法按钮，观察状态变化。"
                : "点击重播查看动画。";
  return {
    id: r.id,
    title: label === r.title ? label : prefix + label + " / " + r.title,
    group: "Anime · " + r.group,
    lib: r.name!,
    help: r.note ?? hint,
    url: "?page=" + r.id,
  };
});
export const motionGroups = [...new Set(motionRows.map((x) => x.group))];
export const byKind = new Map(active.map((x) => [x.id, "动效 · " + x.kind]));
export function MotionPage({ id }: { id: string }) {
  const r = active.find((x) => x.id === id)!,
    name = r.name!,
    opts: string[] = r.choices!;
  const View = components[name as keyof typeof components];
  const n = Number(location.hash.split("~")[1] || 0);
  const [variant, change] = useState(opts[n] ?? opts[0]);
  const editor = id === "anime-editor-studio";
  const [duration, time] = useState(
    Math.max(300, Math.min(4500, Number(location.hash.split("~")[2]) || 1400)),
  );
  const file = name + ".tsx";
  const usage =
    "import { " +
    name +
    ' } from "@howeg/designkit/motion/' +
    name +
    '"\nimport "@howeg/designkit/styles.css"\n\nexport default function Example(){\n  return <' +
    name +
    (variant !== undefined
      ? " defaultVariant={" + JSON.stringify(variant) + "}"
      : "") +
    (editor ? " duration={" + duration + "}" : "") +
    " />\n}";
  return (
    <article data-example={id}>
      {editor && (
        <label className="dk-time">
          时长 {duration} ms{" "}
          <input
            type="range"
            min="300"
            max="4500"
            step="100"
            value={duration}
            onChange={(e) => {
              time(+e.target.value);
              history.replaceState(
                null,
                "",
                "#" + id + "~" + opts.indexOf(variant) + "~" + e.target.value,
              );
            }}
          />
        </label>
      )}
      <View
        duration={duration}
        variant={variant}
        onVariant={(v) => {
          change(v);
          history.replaceState(
            null,
            "",
            "#" + id + "~" + opts.indexOf(v) + (editor ? "~" + duration : ""),
          );
        }}
      />
      <Code file="Example.tsx" text={usage} />
      <Code file={file} text={raw["../src/motion/" + file]} />
      <Code file="Stage.tsx" text={stage} />
      <Code
        file="motion.css"
        text={
          '@import "@howeg/designkit/tokens.css";\n' +
          css.split("/* Anime.js */")[1]
        }
      />
    </article>
  );
}
