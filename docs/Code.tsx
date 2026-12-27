import React, { useEffect, useState, useMemo } from "react";
import { Check, Copy, CodeXml } from "lucide-react";
import hl from "highlight.js/lib/core";
import ts from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";
hl.registerLanguage("xml", xml);
hl.registerLanguage("css", css);
hl.registerLanguage("typescript", ts);
export function Code({
  text,
  file = "Example.tsx",
}: {
  text: string;
  file?: string;
}) {
  text = text.replace(/\r\n?/g, "\n");
  const [message, set] = useState("");
  useEffect(() => set(""), [text]);
  const html = useMemo(
    () =>
      hl.highlight(text, {
        language: file.endsWith("html")
          ? "xml"
          : file.endsWith("css")
            ? "css"
            : "typescript",
      }).value,
    [text, file],
  );
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => set(""), 2200);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <div className="snippet">
      <div>
        <CodeXml />
        {file}
        <button
          type="button"
          aria-label="复制代码"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              set("已复制");
            } catch {
              const old = document.activeElement;
              const field = document.createElement("textarea");
              field.value = text;
              field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
              document.body.appendChild(field);
              field.select();
              try {
                set(document.execCommand("copy") ? "已复制" : "请手动复制");
              } catch {
                set("请手动复制");
              } finally {
                field.remove();
                if (old instanceof HTMLElement)
                  old.focus({ preventScroll: true });
              }
            }
          }}
        >
          {message === "已复制" ? <Check /> : <Copy />}
          <span role="status">{message || "复制"}</span>
        </button>
      </div>
      <pre tabIndex={0}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
