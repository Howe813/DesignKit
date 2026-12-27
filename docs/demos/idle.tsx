import { useRef, useState } from "react";
import { Button } from "@howeg/designkit";
import { IdleGuard } from "@howeg/designkit/interactions/idle";
import "@howeg/designkit/styles.css";
export default function Example() {
  const attempts = useRef(0);
  const [key, set] = useState(() => crypto.randomUUID());
  return (
    <IdleGuard
      key={key}
      timeout={8000}
      warning={4000}
      logout={async (signal) => {
        // 内存适配器，仅首次模拟 503。
        await new Promise((done) => setTimeout(done, 300));
        signal.throwIfAborted();
        if (++attempts.current === 1) throw Error("模拟 503");
      }}
      locked={
        <Button
          onClick={() => {
            attempts.current = 0;
            set(crypto.randomUUID());
          }}
        >
          已退出，重新体验
        </Button>
      }
    >
      内存模拟会话已开启
    </IdleGuard>
  );
}
