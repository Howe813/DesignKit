import React, {useState} from "react"
import {Download,Plus,ArrowDownRight,ArrowUpRight,ChevronRight,Copy} from "lucide-react"
import {Button,Field,Dialog,Toast,Tooltip,DataTable,RollingNumber,TaskProgress,ToolCall,ActionApproval,reviewAction,type ActionApprovalEvent,type ActionApprovalState,Accordion} from "../src"
import { Archive as ArchiveAction } from "../release-prep/Archive"
const storage = {
  read<T>(key: string, fallback: T): T {
    try {
      return (
        JSON.parse(localStorage.getItem("dk:" + key) ?? "null") ?? fallback
      );
    } catch {
      return fallback;
    }
  },
  save(key: string, value: unknown) {
    try {
      localStorage.setItem("dk:" + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};
function param(name: string) {
  return new URL(location.href).searchParams.get(name) || "";
}
function replace(key: string, v: string) {
  const url = new URL(location.href);
  if (v) url.searchParams.set(key, v);
  else url.searchParams.delete(key);
  history.replaceState(null, "", url);
}
type Note = { text: string; undo?: () => void };
const Context = React.createContext((note: Note) => {});
function Code({ text }: { text: string }) {
  const notify = React.useContext(Context);
  return (
    <div className="code">
      <Button
        aria-label="复制代码"
        variant="quiet"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            notify({ text: "已复制" });
          } catch {
            notify({ text: "请选中代码手动复制" });
          }
        }}
      >
        <Copy />
      </Button>
      <pre>{text}</pre>
    </div>
  );
}

const prices = [63640, 2280, 144, 9.24, 0.68],
  assets = ["BTC", "ETH", "SOL", "LINK", "XRP"];
const trades = Array.from({ length: 104 }, (_, i) => {
  const n = (i * 7 + Math.floor(i / 3)) % 5,
    price = +(prices[n] * (1 + Math.sin(i * 1.7) * 0.05)).toFixed(2),
    qty = +(
      (250 +
        Math.abs(Math.cos(i * 7)) *
          3720 *
          (1 + 0.26 * Math.sin(i * 0.14) + 0.18 * Math.cos(i * 0.32))) /
      prices[n]
    ).toFixed(5);
  return {
    id: "T" + (59182 - i),
    time:
      "12/" +
      String(26 - Math.floor(i / 8)).padStart(2, "0") +
      " " +
      String(23 - (i % 8) * 3).padStart(2, "0") +
      ":" +
      String(10 + ((i * 37) % 49)),
    asset: assets[n],
    side: i % 7 < 4 ? "买入" : "卖出",
    price,
    qty,
    total: +(qty * price).toFixed(2),
  };
});
const money = (n: number) =>
  n.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
function Ledger() {
  const [asset, setAsset] = useState(param("asset")),
    [side, setSide] = useState(param("side")),
    [detail, inspect] = useState<(typeof trades)[number]>(),
    [hover, set] = useState(-1);
  const rows = trades.filter(
    (x) => (!asset || x.asset === asset) && (!side || x.side === side),
  );
  const series = Array.from({ length: 13 }, (_, i) =>
      rows
        .filter((x) => x.time.startsWith("12/" + (14 + i)))
        .reduce((a, x) => a + x.total, 0),
    ),
    peak = Math.max(1, ...series);
  const points = series.map((v, i) => [i * 80, 155 - (v / peak) * 140]),
    line = "M" + points.map((x) => x.join(",")).join(" L");
  const notify = React.useContext(Context);
  function download() {
    const data = [Object.keys(trades[0]), ...rows.map((x) => Object.values(x))]
        .map((x) => x.join(","))
        .join("\r\n"),
      a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\ufeff" + data], { type: "text/csv" }),
    );
    a.download = "designkit-demo.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    notify({ text: "已生成 " + rows.length + " 条示例记录" });
  }
  return (
    <>
      <section className="market">
        <div className="dk-row">
          <div>
            成交额（USDT）
            <Tooltip label="2026 年 12 月 14 至 26 日的模拟成交额，按筛选条件汇总。">
              ⓘ
            </Tooltip>
          </div>
          <span>12 月 14 日至 26 日　模拟数据</span>
        </div>
        <div className="value">
          <RollingNumber
            value={
              hover < 0 ? series.reduce((a, b) => a + b, 0) : series[hover]
            }
          />
          {hover >= 0 && <small>12/{14 + hover}</small>}
        </div>
        <svg
          className="chart"
          role="img"
          aria-label="每日成交额走势"
          viewBox="0 0 960 160"
          preserveAspectRatio="none"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            set(
              Math.max(
                0,
                Math.min(12, Math.round(((e.clientX - r.left) / r.width) * 12)),
              ),
            );
          }}
          onPointerLeave={() => set(-1)}
        >
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".22" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[16, 62, 108, 154].map((y) => (
            <path
              key={y}
              d={"M0 " + y + "h960"}
              stroke="var(--dk-border)"
              strokeDasharray="4 6"
            />
          ))}
          <path d={line + " L960 160 H0Z"} fill="url(#area)" />
          <path
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          {hover >= 0 && (
            <path d={"M" + hover * 80 + " 0v160"} stroke="currentColor" />
          )}
        </svg>
        <div className="dk-row">
          {[14, 17, 20, 23, 26].map((n) => (
            <span key={n}>12/{n}</span>
          ))}
        </div>
        <span className="dk-sr">
          {series.map((n, i) => "12/" + (14 + i) + " " + money(n)).join("，")}
        </span>
      </section>
      <div>
        <div className="dk-row filters">
          <h2>成交明细（{rows.length}）</h2>
          <select
            className="dk-input"
            aria-label="资产"
            value={asset}
            onChange={(e) => {
              setAsset(e.target.value);
              replace("asset", e.target.value);
            }}
          >
            <option value="">全部资产</option>
            {assets.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <select
            className="dk-input"
            aria-label="方向"
            value={side}
            onChange={(e) => {
              setSide(e.target.value);
              replace("side", e.target.value);
            }}
          >
            <option value="">全部方向</option>
            <option>买入</option>
            <option>卖出</option>
          </select>
          <Button disabled={!rows.length} onClick={download}>
            <Download />
            导出
          </Button>
        </div>
        <div className="compact">
          <DataTable
            label="成交明细"
            rows={rows}
            rowKey={(x) => x.id}
            empty={
              <Button
                onClick={() => {
                  setAsset("");
                  setSide("");
                  replace("side", "");
                  replace("asset", "");
                }}
              >
                无结果，重置条件
              </Button>
            }
            columns={[
              {
                label: "资产",
                get: (x) => x.asset,
                render: (x) => (
                  <Button
                    className="asset"
                    variant="quiet"
                    onClick={() => inspect(x)}
                  >
                    {x.asset}
                    <ChevronRight />
                  </Button>
                ),
              },
              {
                label: "方向",
                get: (x) => x.side,
                render: (x) => (
                  <span className={x.side === "买入" ? "dk-success" : "sell"}>
                    {x.side === "买入" ? <ArrowDownRight /> : <ArrowUpRight />}
                    {x.side}
                  </span>
                ),
              },
              {
                label: "成交额",
                numeric: true,
                get: (x) => x.total,
                render: (x) => <strong>{money(x.total)}</strong>,
              },
              {
                label: "价格",
                numeric: true,
                get: (x) => x.price,
                render: (x) => money(x.price),
              },
              { label: "数量", get: (x) => x.qty, numeric: true },
              { label: "时间", numeric: true, get: (x) => x.time },
            ]}
          />
        </div>
      </div>
      <Dialog
        open={!!detail}
        title="成交详情"
        onClose={() => inspect(undefined)}
      >
        {detail && (
          <>
            <h2>
              {detail.side} {detail.qty} {detail.asset}
            </h2>
            <p>价格 {money(detail.price)} USDT</p>
            <p>成交额 {money(detail.total)} USDT</p>
            <p>
              {detail.time}　订单号 {detail.id}
            </p>
            <Code text={detail.id} />
          </>
        )}
      </Dialog>
    </>
  );
}
function Projects() {
  const [projects, set] = useState<string[]>(storage.read("projects", [])),
    [name, edit] = useState(storage.read("draft", "")),
    [open, show] = useState(false),
    [step, next] = useState(false),
    [dirty, touch] = useState(false),
    [failed, fail] = useState(false),
    [query, filter] = useState(param("project"));
  const notify = React.useContext(Context),
    clean = name.trim(),
    error = !clean
      ? "请输入名称"
      : projects.some((x) => x.toLowerCase() === clean.toLowerCase())
        ? "这个名称已被使用"
        : "";
  function save(items: string[]) {
    if (!storage.save("projects", items)) {
      fail(true);
      notify({ text: "浏览器存储不可用" });
      return false;
    }
    set(items);
    return true;
  }
  function draft(v: string) {
    edit(v);
    fail(!storage.save("draft", v));
  }
  const visible = projects.filter((x) =>
    x.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="dk-row">
        <h2>本机项目（{projects.length}）</h2>
        <Button
          variant="primary"
          onClick={() => {
            show(true);
            next(false);
            touch(false);
          }}
        >
          <Plus />
          {name ? "继续创建" : "新建项目"}
        </Button>
      </div>
      <Field
        label="查找项目"
        type="search"
        value={query}
        onChange={(e) => {
          filter(e.target.value);
          replace("project", e.target.value);
        }}
      />
      {!visible.length ? (
        <p>{projects.length ? "没有匹配的项目" : "尚未创建项目"}</p>
      ) : (
        visible.map((x) => (
          <div className="dk-row" key={x}>
            <strong>{x}</strong>
            <Button
              onClick={() => {
                if (save(projects.filter((v) => v !== x)))
                  notify({ text: "已移除 " + x, undo: () => save(projects) });
              }}
            >
              移除
            </Button>
          </div>
        ))
      )}
      <Dialog
        title={step ? "确认项目" : "新建项目"}
        open={open}
        onClose={() => show(false)}
      >
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            touch(true);
            if (error) return;
            if (!step) return next(true);
            if (save([clean, ...projects])) {
              draft("");
              show(false);
              filter("");
              replace("project", "");
              notify({
                text: "已创建 " + clean,
                undo: () => {
                  save(projects);
                  draft(clean);
                },
              });
            }
          }}
        >
          {failed && (
            <p role="alert" className="dk-error">
              本地保存失败，请检查浏览器存储权限。
            </p>
          )}
          {step ? (
            <p>将「{clean}」保存到此浏览器。</p>
          ) : (
            <Field
              label="项目名称"
              autoFocus
              maxLength={48}
              value={name}
              onChange={(e) => draft(e.target.value)}
              onBlur={() => touch(true)}
              error={dirty ? error : ""}
              hint="关闭后保留草稿"
            />
          )}
          <div className="dk-row">
            <Button onClick={() => (step ? next(false) : show(false))}>
              {step ? "返回" : "取消"}
            </Button>
            <Button variant="primary" type="submit">
              {step ? "创建" : "下一步"}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}

function ReviewDemo() {
  const proposal: ActionApprovalState = {
    target: "12月成交汇总.csv",
    action: "写入成交汇总",
    summary: "按资产汇总 104 笔模拟成交，生成 5 行记录。原始明细保持不变。",
    revision: 1,
    phase: "pending",
  };
  const [{ state, log }, dispatch] = React.useReducer(
    (
      session: { state: ActionApprovalState; log: string[] },
      event: ActionApprovalEvent,
    ) => {
      const prev = session.state,
        state = reviewAction(prev, event);
      if (prev.phase === state.phase || state.phase === "pending")
        return { ...session, state };
      const decision = {
        approved: "已批准",
        completed: "模拟完成",
        rejected: "已拒绝",
        invalidated: "授权失效",
      }[state.phase];
      const entry =
        "版本 " + prev.revision + "　" + prev.target + "　" + decision;
      return { state, log: [entry, ...session.log] };
    },
    { state: proposal, log: [] as string[] },
  );
  const [timeout, fail] = useState(false);
  const done = state.phase === "completed";
  const rejected = state.phase === "rejected";
  const progress = timeout
    ? "核对中断"
    : done
      ? "已完成"
      : rejected
        ? "已停止"
        : state.phase === "approved"
          ? "已批准"
          : "等待审阅";

  return (
    <div className="review-demo">
      <TaskProgress
        label="生成交易月报"
        done={timeout ? 1 : done ? 3 : 2}
        total={3}
        status={progress}
      />
      <p>本地演示。不会调用模型、连接账户或写入文件。</p>
      <section>
        <h2>工具调用</h2>
        <ToolCall
          name="读取成交记录"
          parameters="12 月 14 日至 26 日"
          result={trades.length + " 笔模拟记录"}
          status="已完成"
        />
        <ToolCall
          name="核对资产总额"
          parameters={trades.length + " 笔成交"}
          result={
            timeout ? (
              "核对超时，尚未生成汇总。"
            ) : (
              <div>
                {assets.map((a) => (
                  <div className="dk-row" key={a}>
                    <span>{a}</span>
                    <span>
                      {money(
                        trades
                          .filter((x) => x.asset === a)
                          .reduce((sum, x) => sum + x.total, 0),
                      )}{" "}
                      USDT
                    </span>
                  </div>
                ))}
              </div>
            )
          }
          status={timeout ? "超时，展开重试" : "已完成"}
          retry={timeout ? () => fail(false) : undefined}
        />
        {done && (
          <ToolCall
            name="写入汇总文件"
            status="模拟完成"
            parameters={state.target}
            result={"版本 " + state.revision + " 的 5 行模拟结果，未写入磁盘。"}
          />
        )}
      </section>
      {timeout ? (
        <p role="alert">核对未完成。展开「核对资产总额」重试。</p>
      ) : (
        <ActionApproval state={state} dispatch={dispatch} />
      )}
      {state.phase === "pending" && !timeout && (
        <Button
          variant="quiet"
          onClick={(e) => {
            const tool =
              e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                ".dk-call button",
              )[1];
            fail(true);
            tool?.focus();
          }}
        >
          模拟核对超时
        </Button>
      )}
      {!!log.length && (
        <Accordion
          items={[
            {
              title: "审批记录（" + log.length + "）",
              body: (
                <ol>
                  {log.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ol>
              ),
            },
          ]}
        />
      )}
    </div>
  );
}

function Archive(){
 const rows=assets.map(asset=>{
   const group=trades.filter(t=>t.asset===asset)
   return {asset,count:group.length,total:group.reduce((sum,t)=>sum+t.total,0)}
 })
 return <>
   <ArchiveAction/>
   <section>
    <div className="dk-row"><h2>按资产汇总</h2><span>12 月 14 日至 26 日 · {trades.length} 笔</span></div>
    <DataTable label="结算报告" rows={rows} rowKey={r=>r.asset} columns={[
      {label:"资产",get:r=>r.asset},
      {label:"笔数",get:r=>r.count,numeric:true},
      {label:"金额 (USDT)",get:r=>r.total,numeric:true,render:r=>money(r.total)}
    ]}/>
    <div className="dk-row"><strong>合计</strong><strong>{money(rows.reduce((sum,r)=>sum+r.total,0))} USDT</strong></div>
   </section>
 </>
}
export {storage, param, type Note, Context, Code, assets, trades, money, Ledger, Projects, ReviewDemo, Archive}
const screens={ledger:Ledger,projects:Projects,ai:ReviewDemo,archive:Archive}
export function Workflow({kind}:{kind:keyof typeof screens}){
 const Screen=screens[kind]
 const [note,notify]=useState<Note>()
 return <Context.Provider value={notify}><main className="dk stack"><Screen/>
 {note&&<Toast key={note.text} undo={note.undo} dismiss={()=>notify(undefined)}>{note.text}</Toast>}</main></Context.Provider>
}
