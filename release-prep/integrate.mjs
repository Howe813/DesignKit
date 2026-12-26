import assert from "node:assert/strict";

// Keep references to the same implementations in the handbook and starter templates.
export function integrate(files, read) {
  const live = "skills/designkit/scripts/live/";
  files.set(
    live + "README.md",
    files
      .get(live + "README.md")
      .replace(
        "检查十页浅深两主题",
        "检查十一页浅深两主题，每个宽度另测归档、撤销与通知关闭后的恢复",
      )
      .replace(
        /在仓库根先准备组件包，再运行 npm --prefix examples\/live-consumer[^\n]+/,
        "在根目录运行 npm test，脚本打包并在独立临时项目内安装、类型检查、静态渲染和构建。若要测试业务项目，用上文的通用模式指定实际预览地址与预期内容。",
      ),
  );
  let cap = files.get(live + "capture.mjs"),
    runner = files.get(live + "live.mjs");
  if (!cap.includes("reviewRect:")) {
    cap = cap.replace(
      "reason: n.failureSummary,",
      "reason: n.failureSummary,\n                    reviewRect: window.__dkReview && el ? el.getBoundingClientRect().toJSON() : null,",
    );
    assert(cap.includes("reviewRect:"));
    files.set(live + "capture.mjs", cap);
  }
  if (!cap.includes("function exerciseArchive(")) {
    cap =
      cap
        .replace("const pages = {", 'const pages = {\n  archive:"归档与撤销",')
        .replace(
          "route, theme, files, failures });\n        }",
          'route, theme, files, failures });\n        }\n        if(handbook&&route==="archive") await exerciseArchive(p,cfg,guard,result.interactions,width)',
        ) +
      "\n" +
      files.get("release-prep/archive-check.mjs");
    runner = runner
      .replace("server ? 20 : 1", "server ? 22 : 1")
      .replace(
        "interactions.length !== 40",
        "interactions.length !== 40+2*views.length",
      );
    assert(
      cap.includes("await exerciseArchive(") &&
        runner.includes("40+2*views.length"),
    );
    files.set(live + "capture.mjs", cap);
    files.set(live + "live.mjs", runner);
  }
  const file = "docs/main.tsx",
    target = "docs/workflows.tsx";
  let main = files.get(file);
  if (main.includes('from "./workflows"')) {
    files.set(target, read(target));
    return;
  }
  function cut(start, end) {
    const i = main.indexOf(start),
      j = end ? main.indexOf(end, i + 1) : main.length;
    assert(i >= 0 && j > i, "Review handbook merge at " + start);
    const chunk = main.slice(i, j);
    main = main.slice(0, i) + main.slice(j);
    return chunk;
  }
  const shared = cut("const storage =", "function App(");
  const screens = cut("const prices =", "function Lab(");
  const review = cut("function ReviewDemo()");
  const module = `import React, {useState} from "react"
import {Download,Plus,ArrowDownRight,ArrowUpRight,ChevronRight,Copy} from "lucide-react"
import {Button,Field,Dialog,Toast,Tooltip,DataTable,RollingNumber,TaskProgress,ToolCall,ActionApproval,reviewAction,type ActionApprovalEvent,type ActionApprovalState,Accordion} from "../src"
import { Archive as ArchiveAction } from "../release-prep/Archive"
${shared}
${screens}
${review}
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
`;
  files.set(target, module);
  function insert(a, b) {
    assert(main.includes(a), "Missing integration anchor " + a);
    main = main.replace(a, b);
  }
  insert(
    "const routes = [",
    `import {storage, param, type Note, Context, Code, assets, trades, money, Ledger, Projects, ReviewDemo, Archive} from "./workflows"
const routes = [`,
  );
  insert(
    '  ["forms",',
    '  ["archive","归档与撤销",BookOpen,"Toast"],\n  ["forms",',
  );
  insert("[0, 3, 7]", "[0, 4, 8]");
  insert('i === 3 ? "组件"', 'i === 4 ? "组件"');
  insert(
    "        </React.Fragment>\n      ))}",
    `        </React.Fragment>
      ))}
      {import.meta.env.PROD && <a href="./library/"><Search/>设计参考库</a>}`,
  );
  insert(
    'id === "patterns" ?',
    'id === "archive" ? <Archive /> : id === "patterns" ?',
  );
  insert(
    "<h2>安装本地包</h2>",
    `<h2>页面模板</h2>
 <div className="dk-row">{routes.slice(0,4).map(([key,label])=><a key={key} href={"?page="+key}>{label}</a>)}</div>
 <Code text={'import { Workflow } from "./docs/workflows"\\nimport "./src/styles.css"\\nimport "./docs/site.css"\\n\\nexport default function Page(){ return <Workflow kind="projects" /> }'} />
 {import.meta.env.PROD && <a href="./library/#dk-archive">查看归档动效与操作示例</a>}
 </section><section><h2>安装本地包</h2>`,
  );
  files.set(file, main);
}
