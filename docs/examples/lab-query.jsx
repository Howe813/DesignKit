// npm install react@19 react-dom@19 @tanstack/react-query@5.108.10
import React from "react";

import {
  QueryClient,
  QueryClientProvider,
  useQuery,
  onlineManager,
} from "@tanstack/react-query";

function Query() {
  let q = useQuery({
    queryKey: ["summary"],
    enabled: false,
    queryFn: () => Promise.resolve("报告已就绪"),
  });
  return (
    <section>
      <p>
        {q.fetchStatus === "paused"
          ? "等待网络恢复"
          : q.data || "等待刷新"}
      </p>
      <button
        onClick={() => {
          onlineManager.setOnline(false);
          q.refetch();
        }}
      >
        模拟断网请求
      </button>{" "}
      <button onClick={() => onlineManager.setOnline(true)}>
        恢复在线
      </button>
    </section>
  );
}

export default function Preview() {
  const [client] = React.useState(() => new QueryClient());
  React.useEffect(
    () => () => {
      client.clear();
      onlineManager.setOnline(navigator.onLine);
    },
    [client],
  );
  return (
    <>
      <style>{`@scope (.sample-stage) {
  :scope {
    margin: 0;
    color: #202435;
    font:
      16px "Segoe UI",
      system-ui,
      sans-serif;
  }
  :scope {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: safe center;
    position: relative;
    min-height: 320px;
    box-sizing: border-box;
    padding: 20px;
    gap: 12px;
  }
  :scope > * {
    max-width: 100%;
  }
  button {
    cursor: pointer;
  }
  * {
    box-sizing: border-box;
  }
  button,
  input {
    font: inherit;
    min-height: 44px;
    padding: 8px 14px;
    background: white;
    color: #233376;
    border: 1px solid #929db7;
    border-radius: 8px;
  }
  button:hover {
    background: #eff3ff;
  }
  button:active {
    background: #d3dcfc;
  }
  section,
  table,
  [cmdk-root] {
    width: min(380px, 100%);
    border-collapse: collapse;
  }
  small {
    color: #58657d;
  }
}
`}</style>
      <div className="sample-stage">
        <QueryClientProvider client={client}>
          <Query />
        </QueryClientProvider>
      </div>
    </>
  );
}
