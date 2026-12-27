import * as React from "react";
import { textureEffects } from "./catalog.js";
import { mount } from "./motion.js";
export interface TextureEffectProps {
  effect: string;
  className?: string;
  style?: React.CSSProperties;
  paused?: boolean;
  speed?: number;
  color?: string;
}
export function TextureEffect({
  effect,
  className,
  style,
  paused = false,
  speed = 1,
  color,
}: TextureEffectProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const [focus, setFocus] = React.useState(false);
  const control = React.useRef<ReturnType<typeof mount>>(undefined);
  const item = textureEffects.find((i) => i.id === effect);
  React.useEffect(() => {
    if (!ref.current || !item) return;
    const instance = mount(ref.current, item.id);
    control.current = instance;
    return () => {
      instance?.dispose();
      control.current = undefined;
    };
  }, [item]);
  React.useEffect(() => {
    control.current?.update(paused, speed, color);
  }, [item, paused, speed, color]);
  if (!item) return null;
  return (
    <button
      type="button"
      className={className}
      disabled={paused || speed <= 0}
      onFocus={(event) =>
        setFocus(event.currentTarget.matches(":focus-visible"))
      }
      onKeyDown={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      onPointerDown={() => setFocus(false)}
      aria-label={item.title + "，方向键移动，空格或回车切换位置，Esc 复位"}
      style={{
        display: "block",
        position: "relative",
        overflow: "hidden",
        padding: 0,
        border: 0,
        width: "100%",
        height: "100%",
        minHeight: "var(--dk-control,44px)",
        aspectRatio: "2 / 1",
        background: "var(--dk-bg,#121521)",
        color: color ?? "var(--dk-action,#A2B5FF)",
        cursor: paused || speed <= 0 ? "default" : "crosshair",
        touchAction: "pan-y",
        outlineOffset: -3,
        ...style,
      }}
    >
      <canvas
        ref={ref}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
      {focus && !paused && speed > 0 && (
        <span
          aria-hidden="true"
          style={{
            pointerEvents: "none",
            position: "absolute",
            inset: 0,
            boxShadow:
              "inset 0 0 0 2px white, inset 0 0 0 4px var(--dk-focus,#354DD7), inset 0 0 0 6px #121521",
          }}
        />
      )}
    </button>
  );
}
