import { Toaster, toast, type ToasterProps } from "sonner";
import { useId, useEffect, useMemo } from "react";
export function useNotices() {
  const toasterId = useId();
  const api = useMemo(() => {
    const ids = new Set<string | number>();
    const send = (
      message: string,
      options: Parameters<typeof toast>[1] = {},
    ) => {
      const id = toast(message, {
        ...options,
        toasterId,
        onDismiss: (t) => {
          ids.delete(t.id);
          options.onDismiss?.(t);
        },
        onAutoClose: (t) => {
          ids.delete(t.id);
          options.onAutoClose?.(t);
        },
      });
      ids.add(id);
      return id;
    };
    return {
      toasterId,
      send,
      dismiss: (id: string | number) => {
        ids.delete(id);
        toast.dismiss(id);
      },
      clear: () => {
        ids.forEach((id) => toast.dismiss(id));
        ids.clear();
      },
      async track<T>(
        job: Promise<T>,
        labels: { loading: string; success: string; error: string },
      ) {
        const id = send(labels.loading, { duration: Infinity });
        try {
          const value = await job;
          if (ids.has(id)) send(labels.success, { id, duration: 3500 });
          return value;
        } catch (e) {
          if (ids.has(id)) send(labels.error, { id, duration: Infinity });
          throw e;
        }
      },
    };
  }, [toasterId]);
  useEffect(() => api.clear, [api]);
  return api;
}
export function NoticeStack(props: ToasterProps) {
  return (
    <Toaster
      closeButton
      position="bottom-right"
      visibleToasts={4}
      {...props}
      toastOptions={{ className: "dk-notice", ...props.toastOptions }}
    />
  );
}
