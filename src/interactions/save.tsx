import { useState, useEffect, useRef, useId } from "react";
import { Toaster, toast } from "react-hot-toast";
import { Button } from "../index.js";
export type Submit<T, R> = (value: T, signal: AbortSignal) => Promise<R>;
export function useSave<T, R>(submit: Submit<T, R>) {
  const [state, set] = useState<{
    phase: "ready" | "saving" | "saved" | "error";
    error?: unknown;
    result?: R;
  }>({ phase: "ready" });
  const active = useRef<AbortController | null>(null),
    last = useRef<{ value: T } | null>(null);
  useEffect(
    () => () => {
      active.current?.abort();
      active.current = null;
    },
    [],
  );
  async function save(value: T) {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    last.current = { value };
    set({ phase: "saving" });
    try {
      const result = await submit(value, controller.signal);
      if (!controller.signal.aborted) {
        set({ phase: "saved", result });
        last.current = null;
        return result;
      }
    } catch (error) {
      if (!controller.signal.aborted) set({ phase: "error", error });
    } finally {
      if (active.current === controller) active.current = null;
    }
  }
  return {
    ...state,
    save,
    retry: () => last.current && save(last.current.value),
    cancel: () => {
      active.current?.abort();
      active.current = null;
      last.current = null;
      set({ phase: "ready" });
    },
  };
}
export function SaveAction<T, R>({
  value,
  submit,
  label = "保存",
  disabled = false,
}: {
  value: T;
  submit: Submit<T, R>;
  label?: string;
  disabled?: boolean;
}) {
  const { phase, save, retry, cancel } = useSave(submit),
    toasterId = useId();
  useEffect(() => {
    const opts = { id: toasterId, toasterId };
    if (phase === "saving") toast.loading("保存中…", opts);
    if (phase === "saved") toast.success("已保存", opts);
    if (phase === "error") toast.error("保存失败", opts);
    if (phase === "ready") toast.remove(toasterId, toasterId);
  }, [phase, toasterId]);
  useEffect(() => () => toast.remove(toasterId, toasterId), [toasterId]);
  return (
    <div className="dk-tools">
      <Toaster
        toasterId={toasterId}
        toastOptions={{ className: "dk-notice" }}
      />
      <Button
        variant="primary"
        busy={phase === "saving"}
        disabled={disabled}
        onClick={() => save(value)}
      >
        {label}
      </Button>
      {phase === "saving" && <Button onClick={cancel}>取消</Button>}
      {phase === "error" && (
        <>
          <span role="alert">保存失败，原内容已保留</span>
          <Button disabled={disabled} onClick={retry}>
            重试上次提交
          </Button>
        </>
      )}
    </div>
  );
}
