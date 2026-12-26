/// <reference types='vite/client' />
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Moon,
  Sun,
  Layers,
  ChartSpline,
  ListChecks,
  FolderPlus,
  TextCursorInput,
  CalendarDays,
  GripVertical,
  PanelsTopLeft,
  Braces,
  Menu,
  Plus,
  Download,
  Copy,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Palette,
} from "lucide-react";
import {
  Button,
  Field,
  Dialog,
  Navigation,
  CommandPalette,
  TaskProgress,
  ToolCall,
  ActionApproval,
  reviewAction,
  type ActionApprovalState,
  type ActionApprovalEvent,
  RollingNumber,
  DataTable,
  OTP,
  Calendar,
  Dropzone,
  Toast,
  Tooltip,
  Carousel,
  Sortable,
  Layout,
  Accordion,
} from "../src";

import tokens from "../tokens/tokens.json";
import designUrl from "../DESIGN.md?url";
import adapterUrl from "../adapters/README.md?url";
import { examples } from "./examples";
import api from "../dist/index.d.ts?raw";
import {storage, param, type Note, Context, Code, assets, trades, money, Ledger, Projects, ReviewDemo, Archive} from "./workflows"
const routes = [
  ["ledger", "交易记录", ChartSpline, "DataTable RollingNumber Tooltip"],
  ["projects", "创建项目", FolderPlus, "Dialog Field Toast"],
  [
    "ai",
    "AI 任务审批",
    ListChecks,
    "TaskProgress ToolCall ActionApproval reviewAction",
  ],
  ["archive","归档与撤销",BookOpen,"Toast"],
  ["forms", "输入与反馈", TextCursorInput, "Button OTP Field Toast Tooltip"],
  ["date", "日期与文件", CalendarDays, "Calendar Dropzone"],
  ["sort", "排序与轮播", GripVertical, "Sortable Carousel"],
  ["nav", "导航与搜索", Search, "Navigation CommandPalette Dialog"],
  ["patterns", "布局模式", PanelsTopLeft, "Layout Accordion"],
  ["tokens", "设计变量", Palette, ""],
  ["start", "接入指南", BookOpen, ""],
] as const;
function App() {
  const [page, setPage] = useState(param("page")),
    [dark, theme] = useState(
      storage.read("dark", matchMedia("(prefers-color-scheme: dark)").matches),
    ),
    [open, show] = useState(false),
    [menu, toggle] = useState(false),
    [note, notify] = useState<Note>(),
    [source, view] = useState(false);
  const [id, title, , components] =
    routes.find((x) => x[0] === page) || routes[0];
  function go(next: string, push = true) {
    if (push) history.pushState(null, "", "?page=" + next);
    setPage(next);
    toggle(false);
    view(false);
    notify(undefined);
    window.scrollTo(0, 0);
    requestAnimationFrame(() =>
      document.querySelector("h1")?.focus({ preventScroll: true }),
    );
  }
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    storage.save("dark", dark);
  }, [dark]);
  useEffect(() => {
    document.title = title + " | DesignKit";
  }, [title]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]")) show(true);
      }
    };
    const back = () => go(param("page"), false);
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("popstate", back);
    };
  }, []);
  const links = (
    <>
      {routes.map(([key, label, Icon], i) => (
        <React.Fragment key={key}>
          {[0, 4, 8].includes(i) && (
            <h3>{i === 0 ? "工作流" : i === 4 ? "组件" : "设计与开发"}</h3>
          )}
          <a
            href={"?page=" + key}
            aria-current={id === key ? "page" : undefined}
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                go(key);
              }
            }}
          >
            <Icon />
            {label}
          </a>
        </React.Fragment>
      ))}
      {import.meta.env.PROD && <a href="./library/"><Search/>设计参考库</a>}
    </>
  );
  return (
    <Context.Provider value={notify}>
      <Navigation label="主导航">
        <div className="top">
          <Button
            variant="quiet"
            className="mobile"
            onClick={() => toggle(true)}
            aria-label="目录"
          >
            <Menu />
          </Button>
          <a className="logo" href="./">
            <Layers />
            DesignKit
          </a>
          <Button
            className="search"
            aria-label="搜索手册"
            onClick={() => show(true)}
          >
            <Search />
            <span>搜索手册</span>
            <kbd>Ctrl K</kbd>
          </Button>
          <Button
            variant="quiet"
            aria-label={dark ? "浅色模式" : "深色模式"}
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
        </div>
      </Navigation>
      <div className="shell">
        <aside className="links">{links}</aside>
        <main>
          <div className="dk-row title">
            <h1 tabIndex={-1}>{title}</h1>
            {components && (
              <Button variant="quiet" onClick={() => view(!source)}>
                <Braces />
                {source ? "返回示例" : "查看 API"}
              </Button>
            )}
          </div>
          {source && (
            <>
              <Code
                text={
                  "import { " +
                  components.split(" ").join(", ") +
                  ' } from "@howeg/designkit"\nimport "@howeg/designkit/styles.css"'
                }
              />
              {components.split(" ").map((name) => (
                <section key={name}>
                  <h2>{name}</h2>
                  <Code text={examples[name]} />
                  <Code
                    text={api
                      .split(/(?=^export )/m)
                      .filter((x) =>
                        x
                          .split("\n")[0]
                          .includes(
                            " " +
                              (name === "DataTable" &&
                              x.startsWith("export type Column")
                                ? "Column"
                                : name),
                          ),
                      )
                      .join("")
                      .trim()}
                  />
                </section>
              ))}
            </>
          )}
          <div key={id} className="stack" hidden={source}>
            {id === "ledger" ? (
              <Ledger />
            ) : id === "projects" ? (
              <Projects />
            ) : id === "ai" ? (
              <ReviewDemo />
            ) : id === "archive" ? <Archive /> : id === "patterns" ? (
              <Patterns />
            ) : id === "tokens" ? (
              <Tokens />
            ) : id === "start" ? (
              <Start />
            ) : (
              <Lab id={id} search={() => show(true)} />
            )}
          </div>
        </main>
      </div>
      <Dialog title="目录" open={menu} onClose={() => toggle(false)}>
        <div className="links">{links}</div>
      </Dialog>
      <CommandPalette
        open={open}
        onClose={() => show(false)}
        commands={routes.map(([key, label, , kw]) => ({
          label,
          keywords: key + " " + kw,
          run: () => go(key),
        }))}
      />
      {note && (
        <Toast
          key={note.text}
          undo={note.undo}
          dismiss={() => notify(undefined)}
        >
          {note.text}
        </Toast>
      )}
    </Context.Provider>
  );
}
function Lab({ id, search }: { id: string; search: () => void }) {
  const [code, change] = useState(""),
    [day, date] = useState(""),
    [file, choose] = useState<File>(),
    [list, set] = useState(["检查数据", "汇总成交额", "发送报告"]),
    [email, input] = useState(""),
    [blur, touch] = useState(false);
  const notify = React.useContext(Context);
  if (id === "forms")
    return (
      <>
        <section>
          <h2>验证码</h2>
          <OTP label="输入 6 位数字" value={code} onChange={change} />
          <p role="status">
            {code.length === 6 ? "已填满，仅演示输入" : "支持粘贴带空格的数字"}
          </p>
        </section>
        <section>
          <h2>邮件订阅</h2>
          <Field
            type="email"
            label="接收地址"
            value={email}
            onBlur={() => touch(true)}
            onChange={(e) => input(e.target.value)}
            error={
              blur && !/^\S+@\S+\.\S+$/.test(email) ? "请填写完整邮箱地址" : ""
            }
          />
          <Button
            variant="primary"
            disabled={!/^\S+@\S+\.\S+$/.test(email)}
            onClick={() => {
              input("");
              touch(false);
              notify({
                text: "示例已完成，不会发信",
                undo: () => input(email),
              });
            }}
          >
            保存
          </Button>
          <Tooltip label="此示例不会发送邮件。">隐私说明</Tooltip>
        </section>
      </>
    );
  if (id === "date")
    return (
      <>
        <section>
          <h2>选择结算日</h2>
          <Calendar value={day} onChange={date} />
          <p role="status">{day || "尚未选择日期"}</p>
        </section>
        <section>
          <h2>添加对账单</h2>
          <Dropzone onFile={choose} />
          {file && (
            <p>
              本地文件 {file.name}，{file.size} 字节，未上传
            </p>
          )}
        </section>
      </>
    );
  if (id === "sort")
    return (
      <>
        <section>
          <h2>报告步骤</h2>
          <Sortable items={list} onChange={set} />
        </section>
        <section>
          <h2>预览顺序</h2>
          <Carousel
            label="报告步骤"
            slides={list.map((x, i) => (
              <div className="slide" key={x}>
                第 {i + 1} 步　{x}
              </div>
            ))}
          />
        </section>
      </>
    );
  return (
    <>
      <p>按 Ctrl K 或 ⌘ K 搜索，方向键选择，回车跳转。按 Esc 回到原处。</p>
      <div>
        <Button variant="primary" onClick={search}>
          打开命令面板
        </Button>
      </div>
      <h2>顶部渐进模糊</h2>
      <p>向下滚动查看导航边缘。六层遮罩从 0、2、4、8、16 过渡至 24px。</p>
      {routes.map(([k, l]) => (
        <p key={k}>
          <a href={"?page=" + k}>{l}</a>
        </p>
      ))}
    </>
  );
}
const patterns = {
  z: "Z 型",
  f: "F 型",
  grail: "圣杯",
  single: "单栏",
  accordion: "手风琴",
  dashboard: "仪表盘",
};
function Patterns() {
  const [kind, set] = useState<keyof typeof patterns>("grail"),
    [asset, select] = useState(assets[0]);
  const rows = trades.filter((x) => x.asset === asset),
    total = money(rows.reduce((a, x) => a + x.total, 0));
  const name = <h2>{asset} 月报</h2>,
    summary = (
      <p>
        12 月共成交 {rows.length} 笔，合计 {total} USDT。
      </p>
    ),
    action = (
      <Button
        variant="primary"
        onClick={() => location.assign("?page=ledger&asset=" + asset)}
      >
        查看明细
      </Button>
    ),
    options = (
      <div>
        {assets.map((a) => (
          <Button
            key={a}
            variant="quiet"
            aria-pressed={asset === a}
            onClick={() => select(a)}
          >
            {a}
          </Button>
        ))}
      </div>
    );
  return (
    <>
      <div className="tabs">
        {Object.entries(patterns).map(([k, v]) => (
          <Button
            key={k}
            aria-pressed={k === kind}
            onClick={() => set(k as typeof kind)}
          >
            {v}
          </Button>
        ))}
      </div>
      <div className="stage">
        {kind === "accordion" ? (
          <Accordion
            items={assets.map((a) => ({
              title: a,
              body: (
                <p>{trades.filter((x) => x.asset === a).length} 笔模拟交易</p>
              ),
            }))}
          />
        ) : (
          <Layout kind={kind}>
            {kind === "grail" ? (
              <>
                {name}
                {options}
                {summary}
                {action}
                <small>模拟交易记录</small>
              </>
            ) : kind === "z" ? (
              <>
                {name}
                {options}
                {summary}
                {action}
              </>
            ) : kind === "dashboard" ? (
              <>
                {options}
                <div>
                  <h2>{total}</h2>成交额（USDT）
                </div>
                <div>
                  <h2>{rows.length}</h2>笔成交
                </div>
                {action}
              </>
            ) : (
              <>
                {name}
                {options}
                {summary}
                {action}
              </>
            )}
          </Layout>
        )}
      </div>
      <Code
        text={
          kind === "accordion"
            ? '<Accordion items={[{ title: "时间范围", body: "最近一周" }]} />'
            : '<Layout kind="' + kind + '">…</Layout>'
        }
      />
    </>
  );
}
function Tokens() {
  return (
    <>
      <div className="scale">
        {Object.entries(tokens.base)
          .filter(([k]) => k.startsWith("brand-"))
          .map(([k, v]) => (
            <div key={k}>
              <div style={{ background: v }} />
              {k.slice(6)}
            </div>
          ))}
      </div>
      <DataTable
        label="主题映射"
        rowKey={(x) => x}
        rows={Object.keys(tokens.light) as (keyof typeof tokens.light)[]}
        columns={[
          { label: "变量", get: (k) => "--dk-" + k },
          { label: "浅色", get: (k) => tokens.light[k] },
          { label: "深色", get: (k) => tokens.dark[k] },
        ]}
      />
      <Accordion
        items={[
          {
            title: "基础变量",
            body: <Code text={JSON.stringify(tokens.base, null, 2)} />,
          },
        ]}
      />
    </>
  );
}
function Start() {
  return (
    <>
      <section>
        <h2>页面模板</h2>
 <div className="dk-row">{routes.slice(0,4).map(([key,label])=><a key={key} href={"?page="+key}>{label}</a>)}</div>
 <Code text={'import { Workflow } from "./docs/workflows"\nimport "./src/styles.css"\nimport "./docs/site.css"\n\nexport default function Page(){ return <Workflow kind="projects" /> }'} />
 {import.meta.env.PROD && <a href="./library/#dk-archive">查看归档动效与操作示例</a>}
 </section><section><h2>安装本地包</h2>
        <p>在组件库目录构建并打包，再从项目安装生成的文件。</p>
        <Code text={"npm ci\nnpm run build\nnpm pack"} />
        <Code
          text={
            "npm install ../DesignKit/howeg-designkit-1.1.0.tgz react react-dom"
          }
        />
      </section>
      <section>
        <h2>React</h2>
        <Code
          text={
            'import { Button } from "@howeg/designkit"\nimport "@howeg/designkit/styles.css"\n\nexport default function Editor(){\n  return <div className="dk" data-theme="light">\n    <Button variant="primary" onClick={() => window.print()}>打印</Button>\n  </div>\n}'
          }
        />
      </section>
      <section>
        <h2>原生 HTML</h2>
        <p>将包内 src 和 tokens 目录放在同一层。</p>
        <Code
          text={
            '<link rel="stylesheet" href="./src/styles.css">\n<body class="dk"><button class="dk-button dk-primary">保存</button></body>'
          }
        />
        <a href="./native.html">打开原生表单</a>
      </section>
      <section>
        <h2>项目设计规范</h2>
        <p>
          从 DesignKit
          根目录运行下方命令，预览目标项目将写入的技能文件。核对路径后添加
          --apply。
        </p>
        <Code text={'node adapters/install.mjs "../my-project" all'} />
        <a download="DESIGN.md" href={designUrl}>
          下载 DESIGN.md
        </a>
        <a download="adapters.md" href={adapterUrl}>
          下载四种工具的安装说明
        </a>
      </section>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

