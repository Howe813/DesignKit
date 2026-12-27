import {
  FloatingPortal,
  FloatingFocusManager,
  useClick,
  useFocus,
  useHover,
  safePolygon,
  useDismiss,
  useRole,
  useInteractions,
  useFloating,
  autoUpdate,
  flip,
  shift,
  offset,
  size,
  type Placement,
} from "@floating-ui/react";
import { useState, type ReactNode } from "react";
import { Button } from "../index.js";
export function FloatingPanel({
  trigger,
  children,
  placement = "bottom-start",
  mode = "click",
  onOpenChange,
  label,
}: {
  trigger: ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  placement?: Placement;
  mode?: "click" | "hover" | "tooltip";
  onOpenChange?: (v: boolean) => void;
  label: string;
}) {
  const [open, set] = useState(false),
    tip = mode === "tooltip";
  function change(v: boolean) {
    set(v);
    onOpenChange?.(v);
  }
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: change,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(8),
      flip(),
      shift({ padding: 8 }),
      size({
        padding: 8,
        apply({ availableHeight, availableWidth, elements }) {
          Object.assign(elements.floating.style, {
            maxHeight: Math.max(0, availableHeight) + "px",
            maxWidth: Math.max(0, availableWidth) + "px",
          });
        },
      }),
    ],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, {
      enabled: mode !== "click",
      handleClose: safePolygon(),
    }),
    useFocus(context, { enabled: mode !== "click" }),
    useClick(context, { stickIfOpen: true }),
    useDismiss(context),
    useRole(context, { role: tip ? "tooltip" : "dialog" }),
  ]);
  return (
    <>
      <Button ref={refs.setReference} {...getReferenceProps()}>
        {trigger}
      </Button>
      {open && (
        <FloatingPortal>
          <FloatingFocusManager
            context={context}
            modal={false}
            disabled={tip}
            initialFocus={mode === "hover" ? -1 : 0}
          >
            <div
              className="dk-x dk-pop"
              ref={refs.setFloating}
              style={floatingStyles}
              {...getFloatingProps({ "aria-label": tip ? undefined : label })}
            >
              {typeof children === "function"
                ? children(() => change(false))
                : children}
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
}
