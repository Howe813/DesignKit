import * as React from "react";
import {
  useState,
  useRef,
  useEffect,
  useId,
  useLayoutEffect,
  type ReactNode as Node,
} from "react";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  safePolygon,
} from "@floating-ui/react";
export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "quiet" | "plain";
  busy?: boolean;
};
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "plain", busy, className = "", children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      {...props}
      aria-busy={busy}
      disabled={busy || props.disabled}
      className={"dk-button dk-" + variant + " " + className}
    >
      {busy ? "处理中…" : children}
    </button>
  ),
);
export function Field({
  label,
  error,
  hint,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
}) {
  const key = useId(),
    name = id || key;
  return (
    <div className="dk-field">
      <label htmlFor={name}>{label}</label>
      <input
        className="dk-input"
        id={name}
        {...props}
        aria-invalid={!!error}
        aria-describedby={error || hint ? name + "-msg" : undefined}
      />
      <span
        id={name + "-msg"}
        role="status"
        className={error ? "dk-error" : ""}
      >
        {error || hint}
      </span>
    </div>
  );
}
export function Navigation({
  children,
  label,
}: {
  children: Node;
  label: string;
}) {
  return (
    <nav aria-label={label} className="dk-nav">
      <div aria-hidden className="dk-blur">
        {[0, 2, 4, 8, 16, 24].map((n, i) => (
          <i
            key={n}
            style={
              {
                "--blur": n + "px",
                "--start": (i - 1) * 16 + "%",
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      {children}
    </nav>
  );
}
export function Dialog({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: Node;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  useLayoutEffect(() => {
    const el = ref.current!;
    if (open) {
      const trigger = document.activeElement;
      el.showModal();
      el.querySelector<HTMLInputElement>("input")?.focus();
      return () => {
        el.close();
        if (trigger instanceof HTMLElement) trigger.focus();
      };
    }
  }, [open]);
  return (
    <dialog
      className="dk-dialog"
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      <div className="dk-row">
        <strong id={id}>{title}</strong>
        <Button aria-label="关闭" variant="quiet" onClick={onClose}>
          ×
        </Button>
      </div>
      {open && children}
    </dialog>
  );
}
export function Toast({
  children,
  undo,
  dismiss,
  delay = 6000,
}: {
  children: Node;
  undo?: () => void;
  dismiss: () => void;
  delay?: number;
}) {
  const [paused, pause] = useState(false),
    latest = useRef(dismiss);
  latest.current = dismiss;
  useEffect(() => {
    if (!paused && delay) {
      const t = setTimeout(() => latest.current(), delay);
      return () => clearTimeout(t);
    }
  }, [paused, delay]);
  return (
    <div
      className="dk-toast"
      onPointerEnter={() => pause(true)}
      onPointerLeave={(e) =>
        pause(e.currentTarget.contains(document.activeElement))
      }
      onFocus={() => pause(true)}
      onBlur={() => pause(false)}
    >
      <span role="status" aria-live="polite">
        {children}
      </span>
      {undo && (
        <Button
          onClick={() => {
            undo();
            dismiss();
          }}
        >
          撤销
        </Button>
      )}
      <Button variant="quiet" aria-label="关闭通知" onClick={dismiss}>
        ×
      </Button>
    </div>
  );
}
export type Command = { label: string; keywords?: string; run: () => void };
export function CommandPalette({
  commands,
  open,
  onClose,
}: {
  commands: Command[];
  open: boolean;
  onClose: () => void;
}) {
  const [q, query] = useState(""),
    [i, set] = useState(0),
    id = useId();
  const list = commands.filter((c) =>
    (c.label + " " + (c.keywords || ""))
      .toLowerCase()
      .includes(q.toLowerCase().trim()),
  );
  useEffect(() => {
    if (!open) {
      query("");
      set(0);
    }
  }, [open]);
  useEffect(() => {
    if (open)
      document.getElementById(id + i)?.scrollIntoView({ block: "nearest" });
  }, [i, open, id]);
  function select(c: Command) {
    onClose();
    c.run();
  }
  return (
    <Dialog title="跳转到" open={open} onClose={onClose}>
      <input
        autoFocus
        role="combobox"
        aria-label="搜索"
        aria-expanded
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={list[i] ? id + i : undefined}
        value={q}
        onChange={(e) => {
          query(e.target.value);
          set(0);
        }}
        placeholder="搜索页面或操作"
        className="dk-input"
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || !list.length) return;
          if (e.key === "Enter" && list[i]) select(list[i]);
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            set(
              (i + (e.key === "ArrowDown" ? 1 : -1) + list.length) %
                list.length,
            );
          }
        }}
      />
      <div className="dk-list" id={id} role="listbox" aria-label="结果">
        {list.map((c, j) => (
          <div
            role="option"
            id={id + j}
            aria-selected={i === j}
            key={c.label}
            onPointerMove={() => set(j)}
            onClick={() => select(c)}
          >
            {c.label}
          </div>
        ))}
      </div>
      {!list.length && (
        <Button
          onClick={() => {
            query("");
            set(0);
          }}
        >
          没有结果，查看全部
        </Button>
      )}
    </Dialog>
  );
}
export function OTP({
  value,
  onChange,
  length = 6,
  label = "验证码",
}: {
  value: string;
  onChange: (v: string) => void;
  length?: number;
  label?: string;
}) {
  return (
    <label className="dk-otp">
      {label}
      <span>
        <input
          aria-label={label}
          inputMode="numeric"
          autoComplete="one-time-code"
          value={value}
          onChange={(e) =>
            onChange(
              e.target.value
                .normalize("NFKC")
                .replace(/\D/g, "")
                .slice(0, length),
            )
          }
        />
        {Array.from({ length }, (_, i) => (
          <b aria-hidden key={i} data-active={i === value.length}>
            {value[i]}
          </b>
        ))}
      </span>
    </label>
  );
}
export function RollingNumber({
  value,
  digits = 2,
  locale = "zh-CN",
}: {
  value: number;
  digits?: number;
  locale?: string;
}) {
  const str = value.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return (
    <span className="dk-number">
      <span className="dk-sr">{str}</span>
      {Array.from(str, (n, i) => (
        <span aria-hidden key={str.length - i}>
          {/\d/.test(n) ? (
            <span style={{ transform: "translateY(-" + Number(n) * 10 + "%)" }}>
              {"0123456789".split("").map((x) => (
                <span key={x}>{x}</span>
              ))}
            </span>
          ) : (
            n
          )}
        </span>
      ))}
    </span>
  );
}
export function Carousel({ slides, label }: { slides: Node[]; label: string }) {
  const [i, set] = useState(0),
    ref = useRef<HTMLDivElement>(null);
  function move(n: number) {
    ref.current?.children[n]?.scrollIntoView({
      block: "nearest",
      inline: "start",
    });
  }
  return (
    <section aria-label={label} aria-roledescription="轮播">
      <div
        className="dk-track"
        ref={ref}
        onScroll={(e) =>
          set(
            Math.round(
              Math.abs(e.currentTarget.scrollLeft) /
                e.currentTarget.clientWidth,
            ),
          )
        }
      >
        {slides.map((s, j) => (
          <div
            key={j}
            ref={(el) => {
              if (el) el.inert = i !== j;
            }}
          >
            {s}
          </div>
        ))}
      </div>
      <div className="dk-row">
        <Button disabled={!i} onClick={() => move(i - 1)}>
          上一页
        </Button>
        <span aria-live="polite">
          {slides.length ? i + 1 : 0} / {slides.length}
        </span>
        <Button disabled={i >= slides.length - 1} onClick={() => move(i + 1)}>
          下一页
        </Button>
      </div>
    </section>
  );
}
export function Sortable({
  items,
  onChange,
}: {
  items: string[];
  onChange: (items: string[]) => void;
}) {
  const [msg, say] = useState(""),
    [target, aim] = useState(-1),
    drag = useRef({ y: 0, to: -1 });
  function move(i: number, j: number) {
    if (j < 0 || j === i || j >= items.length) return;
    const copy = items.slice();
    copy.splice(j, 0, ...copy.splice(i, 1));
    onChange(copy);
    say(items[i] + " 已移至第 " + (j + 1) + " 位");
  }
  return (
    <div>
      {items.map((x, i) => (
        <div className="dk-row dk-sort" key={x} data-target={target === i}>
          <Button
            className="dk-grip"
            aria-label={"拖动或用上下键移动" + x}
            onKeyDown={(e) => {
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                move(i, i + (e.key === "ArrowDown" ? 1 : -1));
              }
            }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { y: e.clientY, to: -1 };
            }}
            onPointerMove={(e) => {
              if (
                !e.currentTarget.hasPointerCapture(e.pointerId) ||
                Math.abs(e.clientY - drag.current.y) < 7
              )
                return;
              const rows =
                e.currentTarget.parentElement!.parentElement!.children;
              const j = Array.from(rows).findIndex((row) => {
                const r = row.getBoundingClientRect();
                return e.clientY >= r.top + 3 && e.clientY <= r.bottom - 3;
              });
              if (j >= 0) {
                drag.current.to = j;
                aim(j);
              }
            }}
            onPointerUp={(e) => {
              const r =
                e.currentTarget.parentElement!.parentElement!.getBoundingClientRect();
              if (
                e.clientX >= r.left &&
                e.clientX <= r.right &&
                e.clientY >= r.top &&
                e.clientY <= r.bottom &&
                Math.abs(e.clientY - drag.current.y) > 6
              )
                move(i, drag.current.to);
              aim(-1);
            }}
            onLostPointerCapture={() => aim(-1)}
            onPointerCancel={() => aim(-1)}
          >
            ⠿
          </Button>
          <span>{x}</span>
          <Button
            disabled={!i}
            aria-label={"上移" + x}
            onClick={() => move(i, i - 1)}
          >
            ↑
          </Button>
          <Button
            disabled={i === items.length - 1}
            aria-label={"下移" + x}
            onClick={() => move(i, i + 1)}
          >
            ↓
          </Button>
        </div>
      ))}
      <span className="dk-sr" role="status">
        {msg}
      </span>
    </div>
  );
}
const iso = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export function Calendar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [current, set] = useState(value || iso(new Date())),
    date = new Date(current + "T12:00"),
    y = date.getFullYear(),
    m = date.getMonth(),
    id = useId();
  const focus = useRef(false);
  useLayoutEffect(() => {
    if (focus.current) document.getElementById(id + current)?.focus();
    focus.current = false;
  }, [current, id]);
  useEffect(() => {
    if (value) set(value);
  }, [value]);
  const month = (delta: number) => set(iso(new Date(y, m + delta, 1)));
  return (
    <div className="dk-calendar">
      <div className="dk-row">
        <Button aria-label="上月" onClick={() => month(-1)}>
          ‹
        </Button>
        <strong aria-live="polite">
          {y} 年 {m + 1} 月
        </strong>
        <Button aria-label="下月" onClick={() => month(1)}>
          ›
        </Button>
      </div>
      <div className="dk-days">
        {Array.from("一二三四五六日", (d) => (
          <span key={d}>{d}</span>
        ))}
        {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
          const d = new Date(y, m, i + 1),
            s = iso(d);
          return (
            <Button
              variant="quiet"
              key={s}
              id={id + s}
              aria-label={s}
              aria-pressed={s === value}
              aria-current={s === iso(new Date()) ? "date" : undefined}
              tabIndex={s === current ? 0 : -1}
              style={{
                gridColumnStart: !i ? ((d.getDay() + 6) % 7) + 1 : undefined,
              }}
              onClick={() => {
                set(s);
                onChange(s);
              }}
              onKeyDown={(e) => {
                const offset = (
                  {
                    ArrowUp: -7,
                    ArrowDown: 7,
                    ArrowLeft: -1,
                    ArrowRight: 1,
                  } as Record<string, number>
                )[e.key];
                if (offset) {
                  e.preventDefault();
                  focus.current = true;
                  set(iso(new Date(y, m, i + 1 + offset)));
                }
              }}
            >
              {i + 1}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
export function Dropzone({
  accept = [".csv"],
  limit = 1048576,
  onFile,
}: {
  accept?: string[];
  limit?: number;
  onFile: (file: File) => void;
}) {
  const [msg, say] = useState(""),
    [over, set] = useState(false);
  function check(files: FileList) {
    set(false);
    const f = files[0];
    if (!f) return;
    if (files.length > 1) return say("一次请选择一个文件");
    if (!accept.some((s) => f.name.toLowerCase().endsWith(s.toLowerCase())))
      return say("请选择 " + accept.join("、") + " 文件");
    if (f.size > limit) return say("文件超过大小限制");
    say("已选择 " + f.name);
    onFile(f);
  }
  return (
    <div>
      <label
        className="dk-drop"
        data-over={over}
        onDragOver={(e) => {
          e.preventDefault();
          set(true);
        }}
        onDragLeave={() => set(false)}
        onDrop={(e) => {
          e.preventDefault();
          check(e.dataTransfer.files);
        }}
      >
        拖入或选择文件（{accept.join("、")}，最多 {Math.ceil(limit / 1024)} KB）
        <input
          type="file"
          accept={accept.join(",")}
          onChange={(e) => {
            if (e.target.files) check(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      <div role="status">{msg}</div>
    </div>
  );
}
export type Column<T> = {
  label: string;
  get: (row: T) => string | number;
  render?: (row: T) => Node;
  numeric?: boolean;
};
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  label,
  empty = "没有记录",
}: {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  label: string;
  empty?: Node;
}) {
  const [sort, set] = useState({ index: -1, dir: 1 }),
    col = columns[sort.index];
  const data = col
    ? [...rows].sort((a, b) => {
        const x = col.get(a),
          y = col.get(b);
        return (
          sort.dir *
          (typeof x === "number" && typeof y === "number"
            ? x - y
            : String(x).localeCompare(String(y), "zh-CN", { numeric: true }))
        );
      })
    : rows;
  return (
    <div role="region" aria-label={label} tabIndex={0} className="dk-scroll">
      <table className="dk-table" aria-label={label}>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={c.label}
                data-num={c.numeric}
                scope="col"
                aria-sort={
                  i !== sort.index
                    ? "none"
                    : sort.dir === 1
                      ? "ascending"
                      : "descending"
                }
              >
                <Button
                  variant="quiet"
                  onClick={() =>
                    set({ index: i, dir: i === sort.index ? -sort.dir : 1 })
                  }
                >
                  {c.label}
                  <span aria-hidden>
                    {sort.index === i ? (sort.dir === 1 ? "↑" : "↓") : "↕"}
                  </span>
                </Button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={rowKey(r)}>
              {columns.map((c) => (
                <td data-num={c.numeric} key={c.label}>
                  {c.render ? c.render(r) : c.get(r)}
                </td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={columns.length}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: Node;
}) {
  const [open, set] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: set,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { delay: { open: 250 }, handleClose: safePolygon() }),
    useFocus(context),
    useDismiss(context),
    useRole(context, { role: "tooltip" }),
  ]);
  return (
    <>
      <Button
        ref={refs.setReference}
        variant="quiet"
        {...getReferenceProps({ onClick: () => set(true) })}
      >
        {children}
      </Button>
      {open && (
        <span
          className="dk-tip"
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
        >
          {label}
        </span>
      )}
    </>
  );
}
export function Layout({
  kind,
  children,
}: {
  kind: "z" | "f" | "grail" | "single" | "dashboard";
  children: Node;
}) {
  return (
    <div className="dk-container">
      <div className={"dk-layout dk-" + kind}>{children}</div>
    </div>
  );
}
export function Accordion({
  items,
}: {
  items: { title: string; body: Node }[];
}) {
  const name = useId();
  return (
    <div className="dk-accordion">
      {items.map((x) => (
        <details name={name} key={x.title}>
          <summary>{x.title}</summary>
          {x.body}
        </details>
      ))}
    </div>
  );
}

// State is rendered from the caller's data. These views never dispatch a tool.
export function TaskProgress({
  label,
  done,
  total,
  status,
}: {
  label: string;
  done: number;
  total: number;
  status: string;
}) {
  const count = Math.max(1, Math.floor(total));
  const value = Math.max(0, Math.min(count, Math.floor(done)));
  return (
    <div className="dk-progress">
      <div className="dk-row">
        <strong>{label}</strong>
        <span role="status">
          {status}　{value} / {count}
        </span>
      </div>
      <progress aria-label={label} value={value} max={count} />
    </div>
  );
}
export function ToolCall({
  name,
  status,
  parameters,
  result,
  retry,
}: {
  name: string;
  status: string;
  parameters: Node;
  result: Node;
  retry?: () => void;
}) {
  const id = useId(),
    ref = useRef<HTMLButtonElement>(null),
    [expanded, show] = useState(false);
  return (
    <div className="dk-call">
      <Button
        ref={ref}
        variant="quiet"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => show(!expanded)}
      >
        <span aria-hidden>{expanded ? "−" : "＋"}</span>
        <span>{name}</span>
        <span>{status}</span>
      </Button>
      <div id={id} hidden={!expanded}>
        <dl>
          <dt>输入</dt>
          <dd>{parameters}</dd>
          <dt>结果</dt>
          <dd>{result}</dd>
        </dl>
        {retry && (
          <Button
            onClick={() => {
              retry();
              ref.current?.focus();
            }}
          >
            重试
          </Button>
        )}
      </div>
    </div>
  );
}
export type ActionApprovalState = {
  action: string;
  summary: string;
  target: string;
  revision: number;
  phase: "pending" | "approved" | "rejected" | "completed" | "invalidated";
};
export type ActionApprovalEvent =
  | { type: "edit"; target: string; action?: string; summary?: string }
  | { type: "approve" | "reject" | "complete" | "restart"; revision: number };
/** A local demonstration only. A backend must independently authorize real actions. */
export function reviewAction(
  state: ActionApprovalState,
  event: ActionApprovalEvent,
): ActionApprovalState {
  if (event.type === "edit") {
    const { action = state.action, summary = state.summary } = event;
    if (
      state.target === event.target &&
      action === state.action &&
      summary === state.summary
    )
      return state;
    return {
      action,
      summary,
      target: event.target,
      revision: state.revision + 1,
      phase:
        state.phase === "approved" || state.phase === "invalidated"
          ? "invalidated"
          : "pending",
    };
  }
  if (event.revision !== state.revision) return state;
  if (event.type === "restart")
    return state.phase === "completed" || state.phase === "rejected"
      ? { ...state, phase: "pending", revision: state.revision + 1 }
      : state;
  if (event.type === "complete")
    return state.phase === "approved"
      ? { ...state, phase: "completed" }
      : state;
  if (!state.target.trim() || !["pending", "invalidated"].includes(state.phase))
    return state;
  return {
    ...state,
    phase:
      event.type === "approve"
        ? "approved"
        : event.type === "reject"
          ? "rejected"
          : state.phase,
  };
}
export function ActionApproval({
  state,
  dispatch,
}: {
  state: ActionApprovalState;
  dispatch: React.Dispatch<ActionApprovalEvent>;
}) {
  const [review, set] = useState<number | null>(null);
  const { revision, phase, target, action, summary } = state;
  const terminal = phase === "completed" || phase === "rejected";
  const invalid = phase === "invalidated";
  const message = {
    pending: "待批准",
    approved: "已批准，尚未执行",
    rejected: "已拒绝，未执行",
    completed: "模拟完成",
    invalidated: "内容已变更，原授权失效",
  }[phase];
  const decide = (type: "approve" | "reject") => {
    if (review !== null) dispatch({ type, revision: review });
    set(null);
  };
  useLayoutEffect(() => {
    if (review !== null && review !== revision) set(null);
  }, [revision, review]);
  return (
    <div className="dk-approval">
      <div className="dk-row">
        <strong>{action}</strong>
        <span>版本 {revision}</span>
      </div>
      <p>{summary}</p>
      <Field
        label="目标文件"
        maxLength={120}
        value={target}
        readOnly={terminal}
        onChange={(e) => dispatch({ type: "edit", target: e.target.value })}
        error={!target.trim() ? "请填写目标文件名" : ""}
      />
      <div className="dk-row">
        <span role="status" className={invalid ? "dk-error" : ""}>
          {message}
        </span>
        <Button
          variant={terminal ? "plain" : "primary"}
          disabled={!target.trim()}
          onClick={() => {
            if (terminal) dispatch({ type: "restart", revision });
            else if (phase === "approved")
              dispatch({ type: "complete", revision });
            else set(revision);
          }}
        >
          {terminal
            ? "重新提议"
            : phase === "approved"
              ? "模拟执行"
              : "审阅操作"}
        </Button>
      </div>
      <Dialog
        open={review === revision}
        title="审阅操作"
        onClose={() => set(null)}
      >
        <p>
          {action}　版本 {revision}
        </p>
        <strong>{target}</strong>
        <p>{summary}</p>
        <div className="dk-row">
          <Button onClick={() => decide("reject")}>拒绝</Button>
          <Button variant="primary" onClick={() => decide("approve")}>
            批准本版
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

export * from "./motion/index.js";
export * from "./reference-effects/index.js";
