import { ErrorBoundary, type ErrorBoundaryProps } from "react-error-boundary";
import { Button } from "../index.js";
export function RecoveryBoundary({
  fallbackRender,
  ...props
}: Pick<
  ErrorBoundaryProps,
  "children" | "onError" | "onReset" | "resetKeys" | "fallbackRender"
>) {
  return (
    <ErrorBoundary
      {...props}
      fallbackRender={
        fallbackRender ??
        (({ resetErrorBoundary }) => (
          <div role="alert">
            此区域加载失败{" "}
            <Button onClick={() => resetErrorBoundary()}>重试</Button>
          </div>
        ))
      }
    />
  );
}
