import * as React from "react";
const styles = `.rfx-mapflow{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-mapflow *{box-sizing:border-box}
.rfx-mapflow :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-mapflow button{cursor:pointer}
.rfx-mapflow button:disabled{opacity:.6;cursor:not-allowed}
.rfx-mapflow button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-mapflow button:enabled:active{transform:translateY(1px)}
.rfx-mapflow button[aria-pressed=true],.rfx-mapflow button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-mapflow :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-mapflow .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-mapflow small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-mapflow strong{font-size:var(--dk-size-20,20px)}
.rfx-mapflow textarea{width:100%;display:block;margin-top:8px}
.rfx-mapflow svg{display:block;max-width:100%;height:auto;width:360px;margin:auto}`;
export function FlowDiagram() {
  const [text, set] = React.useState(
      "浏览器 > 页面\n页面 > 资源库\n页面 > 接口\n接口 > 缓存\n缓存 > 页面",
    ),
    [node, select] = React.useState("页面"),
    [msg, report] = React.useState("");
  const ref = React.useRef<SVGSVGElement>(null);
  const edges = text
    .split("\n")
    .filter((s) => s.trim())
    .map((s) => s.split(">").map((x) => x.trim()));
  const nodes = [...new Set(edges.flat())],
    active = nodes.includes(node) ? node : nodes[0];
  const bad =
    !nodes.length ||
    nodes.length > 8 ||
    edges.length > 10 ||
    edges.some(
      (e) =>
        e.length !== 2 ||
        e[0] === e[1] ||
        e.some((s) => !s || Array.from(s).length > 10),
    );
  const y = (name: string) => 32 + nodes.indexOf(name) * 56;
  const incoming = edges.filter((e) => e[1] === active).map((e) => e[0]),
    outgoing = edges.filter((e) => e[0] === active).map((e) => e[1]);
  function download() {
    if (!ref.current) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(ref.current)], {
        type: "image/svg+xml",
      }),
    );
    a.download = "flow.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    report("已请求下载所选节点的关系图");
  }
  return (
    <section className="rfx-mapflow" aria-label="关系图">
      <style>{styles}</style>
      <label>
        每行一个关系，从起点指向终点
        <textarea
          rows={5}
          value={text}
          onChange={(e) => {
            set(e.target.value);
            report("");
          }}
        />
      </label>
      {bad ? (
        <output>
          请输入「起点 &gt; 终点」，两端需不同。最多 8 个节点、10
          条连线，每个名称限 10 字。
        </output>
      ) : (
        <>
          <div className="tools">
            <label>
              检查节点{" "}
              <select
                value={active}
                onChange={(e) => {
                  select(e.target.value);
                  report("");
                }}
              >
                {nodes.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <button type="button" className="primary" onClick={download}>
              导出 SVG
            </button>
          </div>
          <svg
            ref={ref}
            xmlns="http://www.w3.org/2000/svg"
            width="360"
            height={nodes.length * 56 + 8}
            viewBox={"0 0 360 " + (nodes.length * 56 + 8)}
            role="img"
            aria-label={edges.map((x) => x.join("指向")).join("，")}
          >
            <rect width="100%" height="100%" rx="12" fill="#f4f6fb" />
            {edges.map(([a, b], i) => {
              const from = y(a) - 7,
                to = y(b) + 7,
                k = 215 + i * 14,
                hot = a === active || b === active;
              return (
                <g
                  key={i}
                  stroke={hot ? "#2639b3" : "#78839a"}
                  strokeWidth={hot ? 2.5 : 1.5}
                >
                  <path
                    d={"M192 " + from + " H" + k + " V" + to + " H192"}
                    fill="none"
                    strokeDasharray={hot ? "none" : "4 3"}
                  />
                  <path d={"M201 " + (to - 5) + " l-8 5 8 5"} fill="none" />
                </g>
              );
            })}
            {nodes.map((n) => (
              <g key={n}>
                <rect
                  x={12}
                  y={y(n) - 19}
                  width={180}
                  height={38}
                  rx={7}
                  fill={n === active ? "#2639b3" : "white"}
                  stroke="#78839a"
                />
                <text
                  x={102}
                  y={y(n) + 5}
                  textAnchor="middle"
                  fontFamily="system-ui"
                  fontSize={14}
                  fill={n === active ? "white" : "#14192b"}
                >
                  {n}
                </text>
              </g>
            ))}
          </svg>
          <output>
            流入 · {incoming.join("、") || "无"}　流出 ·{" "}
            {outgoing.join("、") || "无"}
            <br />
            {msg || "实线表示所选节点的直接关系，虚线表示其他关系。"}
          </output>
        </>
      )}
    </section>
  );
}
