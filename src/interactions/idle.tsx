import { useIdleTimer } from "react-idle-timer";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { Dialog, Button } from "../index.js";
export type IdleOptions = {
  timeout: number;
  warning: number;
  logout: (signal: AbortSignal) => Promise<void>;
  onWarning?: () => void;
};
export function useIdleLogout({
  timeout,
  warning,
  logout,
  onWarning,
}: IdleOptions) {
  const [phase, set] = useState<
    "active" | "warning" | "locking" | "error" | "locked"
  >("active");
  const running = useRef<AbortController | null>(null);
  useEffect(
    () => () => {
      running.current?.abort();
      running.current = null;
    },
    [],
  );
  async function lock() {
    if (running.current) return;
    const c = new AbortController();
    running.current = c;
    set("locking");
    try {
      await logout(c.signal);
      if (!c.signal.aborted) set("locked");
    } catch {
      if (!c.signal.aborted) {
        running.current = null;
        set("error");
      }
    }
  }
  const timer = useIdleTimer({
    timeout,
    promptBeforeIdle: warning,
    onPrompt: () => {
      set("warning");
      onWarning?.();
    },
    onIdle: () => void lock(),
    stopOnIdle: true,
    disabled: phase !== "active" && phase !== "warning",
  });
  return {
    phase,
    lock,
    extend: () => {
      if (phase === "warning" && !running.current) {
        timer.activate();
        set("active");
      }
    },
  };
}
export function IdleGuard({
  children,
  locked = "已退出",
  ...options
}: IdleOptions & { children: ReactNode; locked?: ReactNode }) {
  const { phase, lock, extend } = useIdleLogout(options);
  if (phase === "locked") return <div role="status">{locked}</div>;
  if (phase === "error")
    return (
      <div role="alert">
        已锁定，注销失败 <Button onClick={lock}>重试注销</Button>
      </div>
    );
  if (phase === "locking") return <span role="status">正在退出…</span>;
  return (
    <>
      {children}
      <Dialog title="会话即将到期" open={phase === "warning"} onClose={extend}>
        <Button onClick={extend}>继续使用</Button>{" "}
        <Button onClick={lock}>立即退出</Button>
      </Dialog>
    </>
  );
}
