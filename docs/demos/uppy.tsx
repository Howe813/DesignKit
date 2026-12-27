import { useState } from "react";
import { Button } from "@howeg/designkit";
import {
  useTransfer,
  type TransferOptions,
} from "@howeg/designkit/interactions/uppy";
import "@howeg/designkit/styles.css";
// 内存 Tus 传输层。生产接入时移除 httpStack 并改用自己的 endpoint。
function memory(): NonNullable<TransferOptions["httpStack"]> {
  let offset = 0,
    failed = false,
    total = 0;
  return {
    getName: () => "memory",
    createRequest(method, url) {
      const headers = new Headers(),
        controller = new AbortController();
      return {
        getMethod: () => method,
        getURL: () => url,
        getUnderlyingObject: () => ({}),
        setHeader: (k, v) => headers.set(k, v),
        getHeader: (k) => headers.get(k) ?? undefined,
        setProgressHandler: () => {},
        abort: async () => controller.abort(),
        async send(body) {
          await new Promise((r) => setTimeout(r, 150));
          controller.signal.throwIfAborted();
          let status = 204;
          if (method === "POST") {
            status = 201;
            total = Number(headers.get("Upload-Length"));
            offset = 0;
            failed = false;
          } else if (method === "HEAD") status = 200;
          else if (method === "PATCH") {
            if (Number(headers.get("Upload-Offset")) !== offset) status = 409;
            else if (offset > 0 && !failed) {
              failed = true;
              status = 503;
            } else offset += body?.size ?? 0;
          }
          const response = new Headers({
            Location: "https://memory.invalid/upload/1",
            "Upload-Offset": String(offset),
            "Upload-Length": String(total),
            "Tus-Resumable": "1.0.0",
          });
          return {
            getStatus: () => status,
            getBody: () => "",
            getHeader: (k) => response.get(k) ?? undefined,
            getUnderlyingObject: () => ({}),
          };
        },
      };
    },
  };
}
export default function Example() {
  const [httpStack] = useState(memory),
    [url, set] = useState("");
  const t = useTransfer({
    endpoint: "https://memory.invalid/upload/",
    httpStack,
    storeFingerprintForResuming: false,
    chunkSize: 65536,
    retryDelays: [],
    onComplete: set,
  });
  return (
    <>
      {t.phase === "ready" && (
        <Button
          onClick={() =>
            t.send(
              new File(
                [Uint8Array.from({ length: 524288 }, (_, i) => i % 251)],
                "test.bin",
              ),
            )
          }
        >
          上传测试文件
        </Button>
      )}
      {t.phase === "sending" && <Button onClick={t.pause}>暂停</Button>}
      {t.phase === "paused" && <Button onClick={t.resume}>继续上传</Button>}
      {t.phase === "error" && <Button onClick={t.retry}>重试上传</Button>}
      <progress aria-label="上传进度" value={t.progress} max={100} />
      <output>
        {url ? "上传完成" : t.phase === "error" ? "连接中断" : t.progress + "%"}
      </output>
      {t.phase !== "ready" && (
        <Button
          onClick={() => {
            t.cancel();
            set("");
          }}
        >
          重置
        </Button>
      )}
    </>
  );
}
