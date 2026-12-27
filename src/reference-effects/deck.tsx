import * as React from "react";
const styles = `.rfx-deck{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;width:100%;max-width:620px;margin:auto;min-width:0;font:var(--dk-size-14,14px)/1.5 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;color:var(--dk-text,#14192b);overflow-wrap:anywhere;--ink:var(--dk-action,#354dd7);--wash:var(--dk-subtle,#f4f6fb);--paper:var(--dk-surface,white);--edge:var(--dk-outline,#78839a)}
.rfx-deck *{box-sizing:border-box}
.rfx-deck :is(button,input,textarea,select){font:inherit;color:inherit;border:1px solid var(--edge);border-radius:var(--dk-radius-sm,6px);background:var(--paper);min-width:0;min-height:var(--dk-control,44px);padding:6px 10px;max-width:100%}
.rfx-deck button{cursor:pointer}
.rfx-deck button:disabled{opacity:.6;cursor:not-allowed}
.rfx-deck button:enabled:hover{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.rfx-deck button:enabled:active{transform:translateY(1px)}
.rfx-deck button[aria-pressed=true],.rfx-deck button.primary{background:var(--ink);color:var(--dk-on-action,white)}
.rfx-deck :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px;z-index:1}
.rfx-deck .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.rfx-deck small{font-size:inherit;color:var(--dk-text-secondary,#505c73)}
.rfx-deck strong{font-size:var(--dk-size-20,20px)}
.rfx-deck .slide{display:grid;gap:12px;align-content:center;aspect-ratio:16/9;padding:8%;background:#132940;color:#fff;border-radius:var(--dk-radius);container-type:inline-size}
.rfx-deck .slide strong{font-size:clamp(20px,7cqw,36px);line-height:1.25}
.rfx-deck textarea{width:100%;resize:vertical;display:block;margin-top:8px}
.rfx-deck .slide span{color:#93e9cf}`;
export function DeckExport() {
  const [text, set] = React.useState(
      "季度回顾 | 本地示例 · 设计系统\n新增能力 | 从活动月历下钻到日程\n下一步 | 核对移动端触控与读屏",
    ),
    [n, go] = React.useState(0),
    [msg, report] = React.useState("");
  const slides = text
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => {
      const [title, ...rest] = x.split("|");
      return [title.trim(), rest.join("|").trim()];
    });
  const i = Math.max(0, Math.min(slides.length - 1, n)),
    bad = !slides.length || slides.some(([t]) => !t);
  function download() {
    const doc = document.implementation.createHTMLDocument("演示稿");
    doc.documentElement.lang = "zh-CN";
    const meta = doc.createElement("meta");
    meta.name = "viewport";
    meta.content = "width=device-width,initial-scale=1";
    doc.head.append(meta);
    const css = doc.createElement("style");
    css.textContent =
      "html{scroll-snap-type:y proximity;background:#132940;color:white;font:clamp(18px,3vw,38px)/1.4 system-ui;overflow-wrap:anywhere}body{margin:0}section{box-sizing:border-box;min-height:100svh;display:grid;align-content:center;scroll-snap-align:start;padding:8%;white-space:pre-wrap}section:nth-child(even){background:#144643}h1{margin:.5em 0}a{color:#93e9cf;display:inline-block;padding:12px 14px 12px 0}@media print{section{break-after:page;min-height:0;color:black}a{display:none}}";
    doc.head.append(css);
    slides.forEach(([title, body], j) => {
      const s = doc.createElement("section");
      s.id = "s" + j;
      s.textContent = j + 1 + " / " + slides.length;
      const h = doc.createElement("h1");
      h.textContent = title;
      const p = doc.createElement("p");
      p.textContent = body;
      s.append(h, p);
      const nav = doc.createElement("nav");
      for (const k of [j - 1, j + 1])
        if (slides[k]) {
          const a = doc.createElement("a");
          a.href = "#s" + k;
          a.textContent = k > j ? "下一页" : "上一页";
          nav.append(a);
        }
      s.append(nav);
      doc.body.append(s);
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(
        [
          "<!doctype html>",
          doc.documentElement.outerHTML.replace(
            "<head>",
            '<head><meta charset="utf-8">',
          ),
        ],
        { type: "text/html;charset=utf-8" },
      ),
    );
    link.download = "slides.html";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    report("已请求下载 " + slides.length + " 页，请检查下载目录");
  }
  return (
    <section className="rfx-deck" aria-label="离线演示稿">
      <style>{styles}</style>
      <div
        className="slide"
        tabIndex={0}
        role="group"
        aria-label="左右键预览"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            go(
              Math.max(
                0,
                Math.min(
                  slides.length - 1,
                  i + (e.key === "ArrowRight" ? 1 : -1),
                ),
              ),
            );
          }
        }}
      >
        <span>
          {slides.length ? i + 1 : 0} / {slides.length}
        </span>
        <strong>{slides[i]?.[0] || "待填标题"}</strong>
        {slides[i]?.[1]}
      </div>
      <div className="tools">
        <button type="button" disabled={!i} onClick={() => go(i - 1)}>
          上一页
        </button>
        <button
          type="button"
          disabled={i >= slides.length - 1}
          onClick={() => go(i + 1)}
        >
          下一页
        </button>
        <button
          type="button"
          className="primary"
          disabled={bad}
          onClick={download}
        >
          导出 HTML
        </button>
      </div>
      <label>
        每行一页，标题与说明用 | 分隔
        <textarea
          rows={4}
          value={text}
          onChange={(e) => {
            set(e.target.value);
            go(0);
            report("");
          }}
        />
      </label>
      <output>
        {bad ? "每页需填写标题" : msg || "导出后双击打开，可用链接翻页或打印。"}
      </output>
    </section>
  );
}
