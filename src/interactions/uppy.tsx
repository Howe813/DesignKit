import Uppy from "@uppy/core";
import Tus from "@uppy/tus";
import { useState, useEffect, useRef } from "react";
import { Button } from "../index.js";
export type TransferOptions = {
  // Structural browser contract. Keep Node-only types out of public declarations.
  httpStack?: {
    getName(): string;
    createRequest(
      method: string,
      url: string,
    ): {
      getMethod(): string;
      getURL(): string;
      getUnderlyingObject(): unknown;
      setHeader(header: string, value: string): void;
      getHeader(header: string): string | undefined;
      setProgressHandler(handler: (bytesSent: number) => void): void;
      abort(): Promise<void>;
      send(body: Blob | null): Promise<{
        getStatus(): number;
        getBody(): string;
        getHeader(header: string): string | undefined;
        getUnderlyingObject(): unknown;
      }>;
    };
  };
  storeFingerprintForResuming?: boolean;
  headers?: Record<string, string> | (() => Record<string, string>);
  chunkSize?: number;
  retryDelays?: number[];
  withCredentials?: boolean;
  allowedMetaFields?: boolean | string[];
  onProgress?: (sent: number, total: number) => void;
  endpoint: string;
  onComplete?: (url: string, file: File) => void;
  onFailure?: (error: unknown) => void;
};
export function useTransfer({
  endpoint,
  onComplete,
  onFailure,
  ...options
}: TransferOptions) {
  const instance = useRef<Uppy | null>(null),
    callbacks = useRef({ onComplete, onFailure });
  useEffect(() => {
    callbacks.current = { onComplete, onFailure };
  });
  const [phase, set] = useState<
      "ready" | "sending" | "paused" | "error" | "done"
    >("ready"),
    [progress, update] = useState(0);
  function dispose() {
    const old = instance.current;
    instance.current = null;
    old?.destroy();
  }
  function cancel() {
    dispose();
    set("ready");
    update(0);
  }
  useEffect(() => {
    cancel();
    return dispose;
  }, [endpoint]);
  function send(file: File) {
    if (instance.current) return;
    const u = new Uppy({
      autoProceed: false,
      restrictions: { maxNumberOfFiles: 1 },
    });
    instance.current = u;
    function fail(error: unknown) {
      if (instance.current !== u) return;
      set("error");
      callbacks.current.onFailure?.(error);
    }
    try {
      u.use(Tus, { chunkSize: 5 * 1024 * 1024, ...options, endpoint });
      u.on("progress", (n) => {
        if (instance.current === u) update(n);
      })
        .on("upload-error", (_, error) => fail(error))
        .on("upload-success", (_, response) => {
          if (instance.current === u) {
            update(100);
            set("done");
            callbacks.current.onComplete?.(response.uploadURL ?? "", file);
          }
        });
      u.addFile({ name: file.name, type: file.type, data: file });
      set("sending");
      void u.upload().catch(fail);
    } catch (e) {
      fail(e);
    }
  }
  async function retry() {
    const u = instance.current;
    if (!u || phase !== "error") return;
    if (!u.getFiles().length) {
      cancel();
      return;
    }
    set("sending");
    try {
      await u.retryAll();
    } catch (e) {
      if (instance.current === u) {
        set("error");
        callbacks.current.onFailure?.(e);
      }
    }
  }
  return {
    send,
    progress,
    phase,
    retry,
    cancel,
    pause: () => {
      if (phase !== "sending") return;
      instance.current?.pauseAll();
      set("paused");
    },
    resume: () => {
      if (phase !== "paused") return;
      instance.current?.resumeAll();
      set("sending");
    },
  };
}
export function ResumableUpload({
  accept,
  ...props
}: TransferOptions & { accept?: string }) {
  const t = useTransfer(props);
  return (
    <div className="dk-tools">
      {t.phase === "ready" ? (
        <input
          type="file"
          className="dk-input"
          aria-label="选择上传文件"
          accept={accept}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) t.send(file);
          }}
        />
      ) : (
        <>
          <progress aria-label="上传进度" value={t.progress} max={100} />
          <output>
            {t.progress}% ·{" "}
            {
              {
                sending: "上传中",
                paused: "已暂停",
                error: "上传失败",
                done: "上传完成",
              }[t.phase]
            }
          </output>
          {t.phase === "sending" && <Button onClick={t.pause}>暂停</Button>}
          {t.phase === "paused" && <Button onClick={t.resume}>继续上传</Button>}
          {t.phase === "error" && <Button onClick={t.retry}>重试上传</Button>}
          <Button onClick={t.cancel}>
            {t.phase === "done" ? "重新选择" : "取消"}
          </Button>
        </>
      )}
    </div>
  );
}
