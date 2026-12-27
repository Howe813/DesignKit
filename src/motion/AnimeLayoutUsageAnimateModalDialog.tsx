import React from "react";
import { Stage, type MotionProps } from "./Stage.js";
import { createLayout } from "animejs";

const draw: React.ComponentProps<typeof Stage>["draw"] = ({
  dot,
  duration,
  action,
  signal,
  dispose,
}) => {
  const box = dot.parentElement!;
  const dialog = box.querySelector("dialog")!;
  dispose(() => dialog.close());
  dialog.addEventListener(
    "close",
    () => {
      if (!signal.aborted) box.prepend(dot);
    },
    { signal },
  );
  const a = createLayout(box, { duration });
  const change = () => {
    dialog.showModal();
    dialog.append(dot);
  };
  const play = () => {
    a.update(change);
  };
  action("打开对话框", play);
};
export function AnimeLayoutUsageAnimateModalDialog(props: MotionProps) {
  return (
    <Stage {...props} choices={[]} draw={draw}>
      <div className="dk-pieces">
        {["01", "02", "03", "04"].map((s) => (
          <i data-dot key={s}>
            {s}
          </i>
        ))}
        <div className="dk-pocket" />
        <dialog>
          <form method="dialog">
            <button>关闭</button>
          </form>
        </dialog>
      </div>
    </Stage>
  );
}
