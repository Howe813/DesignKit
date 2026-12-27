import { useRef, useState, useEffect } from "react";

import { Button } from "@howeg/designkit";
import {
  onlineManager,
  RequestScope,
  RequestView,
} from "@howeg/designkit/interactions/query";
import "@howeg/designkit/styles.css";
export default function Example() {
  const attempts = useRef(0);
  const [key] = useState(() => crypto.randomUUID());
  const [offline, set] = useState(false);
  useEffect(
    () => () => {
      if (offline) onlineManager.setOnline(navigator.onLine);
    },
    [offline],
  );
  return (
    <RequestScope>
      <Button
        onClick={() => {
          onlineManager.setOnline(offline && navigator.onLine);
          set(!offline);
        }}
      >
        {offline ? "恢复网络" : "模拟离线"}
      </Button>
      <RequestView
        options={{
          enabled: false,
          queryKey: ["report", key],
          queryFn: async ({ signal }) => {
            // 内存适配器，仅首次模拟 503。
            await new Promise((done) => setTimeout(done, 300));
            signal.throwIfAborted();
            if (++attempts.current === 1) throw Error("模拟 503");
            return "已同步 12 条记录";
          },
        }}
      >
        {(v) => <p>{v}</p>}
      </RequestView>
    </RequestScope>
  );
}
