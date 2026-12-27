import { useState, useEffect, type ReactNode } from "react";
import { Command } from "cmdk";
import { Button, Dialog } from "../index.js";
export type Action = {
  id: string;
  label: string;
  keywords?: string[];
  disabled?: boolean;
} & ({ run: () => void; href?: never } | { href: string; run?: never });
export function CommandMenu({
  items,
  trigger = "搜索命令",
  shortcut = true,
  navigate = (href) => location.assign(href),
  onOpenChange,
  search,
}: {
  items: Action[];
  trigger?: ReactNode;
  shortcut?: boolean;
  navigate?: (href: string) => void;
  onOpenChange?: (open: boolean) => void;
  search?: (query: string, signal: AbortSignal) => Promise<Action[]>;
}) {
  const [open, set] = useState(false),
    [query, type] = useState(""),
    [remote, update] = useState<Action[]>([]),
    [message, status] = useState("");
  function change(v: boolean) {
    set(v);
    type("");
    update([]);
    onOpenChange?.(v);
  }
  useEffect(() => {
    if (!shortcut) return;
    function key(e: KeyboardEvent) {
      if (
        !e.defaultPrevented &&
        !e.repeat &&
        !e.isComposing &&
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        change(true);
      }
    }
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [shortcut, onOpenChange]);
  useEffect(() => {
    if (!search || !query || !open) {
      status("");
      return;
    }
    const c = new AbortController();
    status("搜索中…");
    const timer = setTimeout(async () => {
      try {
        const rows = await search(query, c.signal);
        if (!c.signal.aborted) {
          update(rows);
          status("");
        }
      } catch {
        if (!c.signal.aborted) status("搜索失败，请修改关键词重试");
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      c.abort();
    };
  }, [query, search, open]);
  return (
    <>
      <Button onClick={() => change(true)}>{trigger}</Button>
      <Dialog title="命令面板" open={open} onClose={() => change(false)}>
        <Command
          className="dk-x"
          label="快速操作"
          loop
          shouldFilter={!search}
          onKeyDownCapture={(e) => {
            if (e.key === "Enter" && e.nativeEvent.isComposing)
              e.stopPropagation();
          }}
        >
          <Command.Input
            className="dk-input"
            placeholder="搜索操作"
            value={query}
            onValueChange={(q) => {
              type(q);
              update([]);
            }}
          />
          <Command.List>
            <Command.Empty>{message || "没有匹配的命令"}</Command.Empty>
            {(search && query ? remote : items).map((item) => (
              <Command.Item
                key={item.id}
                value={item.id}
                disabled={item.disabled}
                keywords={[item.label, ...(item.keywords ?? [])]}
                onSelect={() => {
                  change(false);
                  if (item.run) item.run();
                  else navigate(item.href);
                }}
              >
                {item.label}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </Dialog>
    </>
  );
}
