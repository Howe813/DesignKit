import React, { useRef, useState } from "react";
import { Button, Toast } from "../src";

export function Archive() {
  const [archived, setArchived] = useState(false);
  const [notice, show] = useState(false);
  const row = useRef<HTMLDivElement>(null);
  function restore() {
    setArchived(false);
    show(false);
    row.current?.querySelector("button")?.focus();
  }
  return (
    <section aria-label="报告归档">
      <div className="dk-row" ref={row}>
        <div>
          <h2>十二月结算报告</h2>
          <p role="status">{archived ? "已归档" : "收件箱"} · 模拟数据</p>
        </div>
        <Button
          variant="primary"
          onClick={
            archived
              ? restore
              : () => {
                  setArchived(true);
                  show(true);
                }
          }
        >
          {archived ? "恢复到收件箱" : "归档"}
        </Button>
      </div>
      {notice && (
        <Toast
          undo={restore}
          dismiss={() => {
            if (document.activeElement?.closest(".dk-toast"))
              row.current?.querySelector("button")?.focus();
            show(false);
          }}
        >
          报告已归档
        </Toast>
      )}
    </section>
  );
}
