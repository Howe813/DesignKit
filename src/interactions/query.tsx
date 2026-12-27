import {
  onlineManager,
  QueryClient,
  QueryClientProvider,
  useQuery,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Button } from "../index.js";
export { onlineManager };
export function RequestScope({
  children,
  client,
}: {
  children: ReactNode;
  client?: QueryClient;
}) {
  const [local] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client ?? local}>
      {children}
    </QueryClientProvider>
  );
}
export function useRequest<T>(options: UseQueryOptions<T>) {
  return useQuery<T>({
    retry: 2,
    retryDelay: (n) => Math.min(1000 * 2 ** n, 30000),
    refetchOnReconnect: true,
    ...options,
    networkMode: "online",
  });
}
export function RequestView<T>({
  options,
  children,
}: {
  options: UseQueryOptions<T>;
  children: (value: T) => ReactNode;
}) {
  const q = useRequest(options);
  return (
    <div className="dk-x">
      {q.data !== undefined && children(q.data)}
      <div role="status">
        {q.isPaused
          ? "等待网络恢复"
          : q.isFetching
            ? "正在请求…"
            : q.isError
              ? "请求失败"
              : ""}
      </div>
      <Button disabled={q.isPaused || q.isFetching} onClick={() => q.refetch()}>
        {q.isError ? "重试" : "刷新"}
      </Button>
    </div>
  );
}
