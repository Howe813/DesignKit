/// <reference types="vite/client"/>
import React, { useState, useEffect, useRef, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Menu,
  Sun,
  Moon,
  ChevronRight,
  MousePointer2,
  Sparkles,
  Image,
  TextCursorInput,
  PanelLeft,
  WandSparkles,
  Brain,
  RotateCw,
  FormInput,
  LayoutGrid,
  ArrowLeft,
  ArrowRight,
  Command,
  RotateCcw,
  Orbit,
  Boxes,
  PanelsTopLeft,
  BookOpen,
  SwatchBook,
  Layers,
} from "lucide-react";
import { Navigation, Dialog, CommandPalette } from "@howeg/designkit";
import {
  Collection,
  Source,
  keywords,
  category,
  motion,
  refs,
  textures,
  oldDemos,
} from "./Collection";
import { Code } from "./Code";
import { Start, Tokens } from "./guide";
import local from "./local.json";
import { catalog } from "./interactions";
import Wave from "./scenes/wave";
import Patterns from "./scenes/patterns";
import Order from "./scenes/order";
import Slides from "./scenes/slides";
import tokens from "../tokens/tokens.json";
import api from "../dist/index.d.ts?raw";
import "./studio.css";
import { ReferencePage, referenceRows } from "./ReferencePage";
const practiceGroups = [...new Set(referenceRows.map((r) => r.group))];
import { MotionPage, motionRows, motionGroups, byKind } from "./MotionPage";
for (const r of referenceRows) byKind.set(r.id, r.motion);
const extraTags = new Map([
  ...referenceRows.map((x) => [x.id, x.motion] as const),
  ...motionRows.map(
    (x) => [x.id, "anime.js " + (byKind.get(x.id) ?? "")] as const,
  ),
]);
const files = import.meta.glob<{ default: React.ComponentType }>(
  "./demos/*.tsx",
);
const raw = import.meta.glob<string>("./{demos,scenes}/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const scenes = import.meta.glob<React.ComponentType>("./scenes/*.tsx", {
  import: "default",
  eager: true,
});
const views: Record<string, React.ComponentType> = {
  ...scenes,
  ...Object.fromEntries(
    Object.entries(files).map(([key, load]) => [key, React.lazy(load)]),
  ),
};
type Entry = {
  id: string;
  title: string;
  group: string;
  lib: string;
  help?: string;
  url: string;
  ref?: string;
  scenes?: string[];
};
function scene(
  id: string,
  title: string,
  group: string,
  lib: string,
  scenes = [id],
): Entry {
  return { id, title, group, lib, scenes, url: "?page=" + id };
}
const flows = ["工作流", "基础组件", "接入"];
const formal: Entry[] = catalog.map((c, i) => ({
  ...c,
  id: "demo-" + c.id,
  group: category(c.id),
  url: "?page=interactions&demo=" + c.id,
}));
const original = [
  scene("ledger", "交易记录", flows[0], "DataTable"),
  scene("projects", "创建项目", flows[0], "Dialog"),
  scene("ai", "AI 任务审批", flows[0], "ActionApproval"),
  scene("patterns", "布局模式", flows[0], "Layout"),
  scene("forms", "输入与反馈", flows[1], "OTP · Field", ["otp", "mail"]),
  scene("date", "日期与文件", flows[1], "Calendar", ["day", "file"]),
  scene("sort", "排序与轮播", flows[1], "Sortable", ["order", "slides"]),
  scene("nav", "导航与搜索", flows[1], "Navigation"),
  scene("tokens", "设计变量", flows[2], "Tokens", []),
  scene("start", "接入指南", flows[2], "Setup", []),
  scene("api", "组件类型", flows[2], "API", []),
];
const entries: Entry[] = [
  scene("wave", "流动轨迹", "动效与区块", "Orbit"),
  ...formal,
  ...original,
  ...refs,
  ...textures,
  ...oldDemos,
  ...motionRows,
  ...referenceRows,
];
const groups = [
  "动效与区块",
  "内容展示",
  "导航与布局",
  "操作与反馈",
  "输入与验证",
  "人工智能",
  "插画",
  "交互纹理",
  "加载与恢复",
  "基础组件",
  "工作流",
  "接入",
  ...motionGroups,
  ...practiceGroups,
];
const icons = [
  WandSparkles,
  LayoutGrid,
  PanelLeft,
  MousePointer2,
  TextCursorInput,
  Brain,
  Image,
  Orbit,
  RotateCw,
  Boxes,
  PanelsTopLeft,
  BookOpen,
  ...motionGroups.map(() => Orbit),
  ...practiceGroups.map(() => Layers),
];
const offline = location.protocol === "file:";
const hrefFor = (x: Entry) => (offline ? "#" + x.id : x.url);
function current() {
  const q = new URLSearchParams(location.search),
    page = q.get("page"),
    id =
      location.hash.slice(1) ||
      q.get("ref") ||
      (page === "interactions" ? "demo-" + (q.get("demo") || "command") : page);
  const route = id?.split("~")[0];
  const archive = local.find((x) => x.id === id && !x.interaction);
  return (
    entries.find((x) => x.id === route) ??
    (archive
      ? {
          id: archive.id,
          title: archive.title,
          group: "研究存档",
          url: "?ref=" + id,
          lib: "Archive",
        }
      : entries[0])
  );
}
function Page({ item }: { item: Entry }) {
  const [paused, pause] = useState(false),
    [n, set] = useState(0),
    [kind, choose] = useState("grail"),
    [order, reorder] = useState(["检查数据", "汇总成交额", "发送报告"]);
  if (item.id.startsWith("refx-")) return <ReferencePage id={item.id} />;
  if (item.id.startsWith("anime-")) return <MotionPage id={item.id} />;
  if (item.ref) return <Collection id={item.id} />;
  if (item.group === "研究存档")
    return (
      <p>
        此来源仅供研究，未提供可运行实现。存档编号 <code>{item.id}</code>
      </p>
    );
  if (item.id === "start") return <Start />;
  if (item.id === "tokens")
    return (
      <>
        <Tokens />
        <Code text={JSON.stringify(tokens, null, 2)} file="tokens.json" />
      </>
    );
  if (item.id === "api") return <Code text={api} file="index.d.ts" />;
  return (
    <>
      {(item.scenes ?? [item.id.slice(5)]).map((id) => {
        const path =
            "./" + (item.scenes ? "scenes" : "demos") + "/" + id + ".tsx",
          View = views[path];
        let text = raw[path];
        if (item.scenes) {
          if (id === "wave")
            text = text
              .replace(/initial\s*=\s*0/, "initial = " + n)
              .replace(/startPaused\s*=\s*false/, "startPaused = " + paused);
          if (id === "patterns")
            text = text.replace(
              /initial\s*=\s*"grail"/,
              'initial = "' + kind + '"',
            );
          if (
            (id === "slides" || id === "order") &&
            order[0] + order[1] !== "检查数据汇总成交额"
          )
            text = text.replace(
              /(items|initial)\s*=\s*\[[^\]]+\]/,
              "$1 = " + JSON.stringify(order),
            );
        }
        return (
          <article key={path} data-example={path}>
            <div
              className={
                !item.scenes
                  ? "demo-stage"
                  : id === "wave"
                    ? "wave"
                    : "work stack"
              }
            >
              <Suspense fallback={<p role="status">载入组件…</p>}>
                {!item.scenes ? (
                  <div className="dk-tools">
                    <View />
                  </div>
                ) : id === "wave" ? (
                  <Wave onMode={set} onPause={pause} />
                ) : id === "patterns" ? (
                  <Patterns onKind={choose} />
                ) : id === "order" ? (
                  <Order onOrder={reorder} />
                ) : id === "slides" ? (
                  <Slides items={order} />
                ) : (
                  <View />
                )}
              </Suspense>
            </div>
            <Code file={id + ".tsx"} text={text} />
            {item.scenes ? (
              id !== "wave" && <Source path={"./parts/" + id + "-parts.tsx"} />
            ) : (
              <Source path={"../src/interactions/" + id + ".tsx"} />
            )}
          </article>
        );
      })}
    </>
  );
}
function Directory({ item, go }: { item: Entry; go: (e: Entry) => void }) {
  const [byMotion, change] = useState(false);
  const groupOf = (x: Entry) =>
    byMotion ? (byKind.get(x.id) ?? motion(x.id, x.group)) : x.group;
  const sections = byMotion ? [...new Set(entries.map(groupOf))] : groups;
  const [filter, set] = useState(""),
    [expanded, expand] = useState<string[]>([
      ...groups.slice(0, 2),
      item.group,
    ]);
  const root = useRef<HTMLDivElement>(null);
  // Keep disclosure, filter and scroll state independent of the route.
  React.useLayoutEffect(() => {
    const a = root.current?.querySelector<HTMLElement>("[aria-current]");
    const box = a?.closest("aside");
    if (a && box && box.clientHeight && a.offsetTop > box.clientHeight - 52)
      box.scrollTop = a.offsetTop - 160;
  }, []);
  const matches = entries.filter((x) =>
    filter
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .every((k) =>
        (keywords(x) + " " + (extraTags.get(x.id) ?? "")).includes(k),
      ),
  );
  return (
    <div className="directory" ref={root}>
      <div className="directory-tools">
        <label>
          <Search />
          <input
            type="search"
            aria-label="筛选目录"
            placeholder="试试 弹簧、交错、路径…"
            value={filter}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <div className="classify">
          {["按功能", "按动效"].map((title, i) => (
            <button
              key={title}
              aria-pressed={byMotion === !!i}
              onClick={() => {
                change(!!i);
                const g = i
                  ? (byKind.get(item.id) ?? motion(item.id, item.group))
                  : item.group;
                expand((a) => [...new Set([...a, g])]);
                const parent = root.current?.closest("dialog,aside");
                if (parent) parent.scrollTop = 0;
              }}
            >
              {i ? <Sparkles /> : <LayoutGrid />}
              {title}
            </button>
          ))}
        </div>
      </div>
      <nav aria-label="组件目录">
        {!filter && (
          <button
            className="group anime-jump"
            onClick={() => {
              set("anime-");
              const box = root.current?.closest("aside,dialog");
              if (box) box.scrollTop = 0;
            }}
          >
            <Orbit />
            Anime.js 动效 <small>{motionRows.length} 项</small>
          </button>
        )}
        {offline && filter === "anime-" && (
          <a href="./coverage.html">查看全部文档与变体索引</a>
        )}
        {sections.map((g, i) => {
          const rows = matches.filter((x) => groupOf(x) === g),
            open = !!filter || expanded.includes(g),
            Icon = byMotion
              ? [Orbit, Sparkles, MousePointer2, RotateCw, Layers, SwatchBook][
                  i % 6
                ]
              : icons[i];
          return rows.length ? (
            <div key={g}>
              <button
                className="group"
                aria-expanded={open}
                onClick={() => {
                  if (filter) {
                    set("");
                    expand([g]);
                    return;
                  }
                  expand(
                    open ? expanded.filter((x) => x !== g) : [...expanded, g],
                  );
                }}
              >
                <Icon />
                {g}
                <ChevronRight />
              </button>
              {open &&
                rows.map((x) => (
                  <a
                    key={x.id}
                    href={hrefFor(x)}
                    aria-current={x.id === item.id ? "page" : undefined}
                    onClick={(e) => {
                      if (!e.ctrlKey && !e.metaKey) {
                        e.preventDefault();
                        go(x);
                      }
                    }}
                  >
                    <span>
                      {x.title.split(" · ")[0]}
                      {[
                        "projects",
                        "ledger",
                        "ai",
                        "patterns",
                        "forms",
                        "date",
                        "sort",
                        "nav",
                      ].includes(x.id) && (
                        <small className="exports">
                          {
                            (
                              {
                                projects: "Button · Dialog",
                                ledger: "DataTable · Tooltip · RollingNumber",
                                ai: "Accordion · ToolCall · TaskProgress · ActionApproval",
                                patterns: "Layout",
                                forms: "OTP · Field · Toast",
                                date: "Calendar · Dropzone",
                                sort: "Sortable · Carousel",
                                nav: "CommandPalette · Navigation",
                              } as Record<string, string>
                            )[x.id]
                          }
                        </small>
                      )}
                    </span>
                    {x.title.includes(" · ") && (
                      <small>{x.title.split(" · ")[1]}</small>
                    )}
                  </a>
                ))}
            </div>
          ) : null;
        })}
        {!matches.length && <p>没有匹配项</p>}
      </nav>
    </div>
  );
}
function App() {
  const [item, select] = useState<Entry>(current),
    [menu, toggle] = useState(false),
    [open, show] = useState(false),
    [version, reset] = useState(0);
  const [dark, theme] = useState(() => {
    try {
      return localStorage.getItem("dk:studio") !== "light";
    } catch {
      return true;
    }
  });
  const i = entries.indexOf(item);
  function go(next: Entry, push = true) {
    if (push) history.pushState(null, "", hrefFor(next));
    if (next.id === item.id) reset((n) => n + 1);
    select(next);
    show(false);
    toggle(false);
    window.scrollTo(0, 0);
    if (!document.activeElement?.closest("aside"))
      requestAnimationFrame(() =>
        document.querySelector("h1")?.focus({ preventScroll: true }),
      );
  }
  useEffect(() => {
    document.title = item.title + " · DesignKit";
  }, [item]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("dk:studio", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  useEffect(() => {
    const back = () => { reset((n) => n + 1); go(current(), false) },
      shortcut = (e: KeyboardEvent) => {
        if (
          !e.defaultPrevented &&
          !document.querySelector('[data-example="lab-command-more"]') &&
          !e.isComposing &&
          (e.ctrlKey || e.metaKey) &&
          e.key.toLowerCase() === "k"
        ) {
          e.preventDefault();
          if (!document.querySelector("dialog[open]")) show(true);
        }
      };
    history.scrollRestoration = "manual";
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("popstate", back);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  const drawer = useRef<HTMLDialogElement>(null);
  const saved = useRef<{ top: number; focus: HTMLElement | null }>({
    top: 0,
    focus: null,
  });
  React.useLayoutEffect(() => {
    const el = drawer.current!;
    if (!menu) return;
    el.showModal();
    (saved.current.focus || el.querySelector("input"))?.focus({
      preventScroll: true,
    });
    el.scrollTop = saved.current.top;
    const wide = matchMedia("(min-width: 768px)");
    const close = () => {
      if (wide.matches) toggle(false);
    };
    wide.addEventListener("change", close);
    return () => {
      saved.current = {
        top: el.scrollTop,
        focus: el.contains(document.activeElement)
          ? (document.activeElement as HTMLElement)
          : null,
      };
      el.close();
      wide.removeEventListener("change", close);
    };
  }, [menu]);
  const dir = <Directory item={item} go={go} />;
  return (
    <>
      <Navigation label="主导航">
        <div className="dk-handbook-bar">
          <button
            className="phone mobile"
            aria-label="目录"
            onClick={() => toggle(true)}
          >
            <Menu />
          </button>
          <a
            className="brand"
            href={offline ? "#wave" : "./"}
            onClick={(e) => {
              e.preventDefault();
              go(entries[0]);
            }}
          >
            <i aria-hidden="true" />
            DesignKit
          </a>
          <span className="release">1.5.0</span>
          <button
            className="finder"
            aria-label="搜索手册"
            onClick={() => show(true)}
          >
            <Search />
            <span>搜索手册</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button
            aria-label={dark ? "浅色模式" : "深色模式"}
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </Navigation>
      <div className="studio">
        <aside>{dir}</aside>
        <main>
          <div className="crumb">
            <span>{item.group}</span>
            <ChevronRight />
            {item.id.startsWith("anime-") ? "v5.1.0" : item.lib}
            <div />
            <button
              aria-label="上一项"
              disabled={i <= 0}
              onClick={() => go(entries[i - 1])}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="下一项"
              disabled={i === entries.length - 1}
              onClick={() => go(entries[i + 1])}
            >
              <ArrowRight />
            </button>
          </div>
          <div className="heading">
            <h1 tabIndex={-1}>{item.title}</h1>
            {item.ref || item.scenes?.length || item.help ? (
              <button
                aria-label="重置示例"
                title="重置示例"
                onClick={() => reset(version + 1)}
              >
                <RotateCcw />
              </button>
            ) : null}
          </div>
          {item.help && <p className="hint">{item.help}</p>}
          {item.ref && (
            <p className="hint">
              {item.id.startsWith("texture-")
                ? "移动指针、轻触或用方向键定位。空格与回车切换位置，Esc 复位。"
                : item.id.includes("context-menu")
                  ? "右键打开菜单。"
                  : item.id.includes("hover") || item.id.includes("tooltip")
                    ? "悬停或聚焦触发。"
                    : item.id.startsWith("lab-")
                      ? "独立示例 · 使用模拟数据"
                      : "直接体验下方组件，复制示例或完整实现。"}
            </p>
          )}
          <div className="stack entered" key={item.id + version}>
            <Page item={item} />
          </div>
        </main>
      </div>
      <dialog
        className="dk-dialog"
        ref={drawer}
        aria-label="目录"
        onCancel={(e) => {
          e.preventDefault();
          toggle(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              toggle(false);
          }
        }}
      >
        <div className="dk-row">
          <strong>目录</strong>
          <button
            className="dk-button"
            aria-label="关闭"
            onClick={() => toggle(false)}
          >
            ×
          </button>
        </div>
        {dir}
      </dialog>
      {open && (
        <CommandPalette
          open={open}
          onClose={() => show(false)}
          commands={[
            ...original,
            ...entries.filter((x) => !original.includes(x)),
          ].map((x) => ({
            label: x.title + " · " + x.group,
            keywords: keywords(x) + " " + (extraTags.get(x.id) ?? ""),
            run: () => go(x),
          }))}
        />
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
