import * as React from "react";
import { createTimeline, spring, utils, stagger } from "animejs";

const curves = ["outQuad", "linear", "inOutCubic", "spring"] as const;
type Curve = (typeof curves)[number];
type Track = {
  label: string;
  color: string;
  start: number;
  duration: number;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  frames: number[];
  spin: boolean;
};
type Project = {
  version: 1;
  name: string;
  curve: Curve;
  bounce: number;
  gap: number;
  seed: number;
  jitter: number;
  duration: number;
  scroll: boolean;
  enter: number;
  leave: number;
  tracks: Track[];
};
function track(i: number): Track {
  return {
    label: "ABCDEF"[i],
    color: ["#a1efca", "#ffba7a", "#acbaff", "#ff9aaa", "#83e1ff", "#eed471"][
      i
    ],
    start: 0,
    duration: 0,
    x: 80 - i * 6,
    y: 0,
    rotate: 90,
    scale: 100,
    frames: [],
    spin: true,
  };
}
const initial: Project = {
  version: 1,
  name: "接力",
  curve: "outQuad",
  bounce: 30,
  gap: 180,
  seed: 18,
  jitter: 0,
  duration: 1200,
  scroll: false,
  enter: 10,
  leave: 90,
  tracks: [track(0), track(1), track(2)],
};
const key = "dk.motionWorkbench.v1";
const num = (n: number, a: number, b: number) =>
  Number.isInteger(n) && n >= a && n <= b;
const valid = (d: Project) =>
  d?.version === 1 &&
  typeof d.name === "string" &&
  d.name.length <= 32 &&
  curves.includes(d.curve) &&
  num(d.bounce, 0, 65) &&
  num(d.gap, 0, 900) &&
  d.gap % 10 === 0 &&
  num(d.seed, 1, 9999) &&
  num(d.jitter, 0, 10) &&
  num(d.duration, 200, 5000) &&
  d.duration % 10 === 0 &&
  typeof d.scroll === "boolean" &&
  num(d.enter, 0, 49) &&
  num(d.leave, 51, 100) &&
  Array.isArray(d.tracks) &&
  num(d.tracks.length, 1, 6) &&
  d.tracks.every(
    (t) =>
      t &&
      typeof t.label === "string" &&
      t.label.length <= 8 &&
      typeof t.color === "string" &&
      /^#[0-9a-f]{6}$/i.test(t.color) &&
      num(t.start, 0, 4000) &&
      t.start % 10 === 0 &&
      (t.duration === 0 ||
        (num(t.duration, 200, 5000) && t.duration % 10 === 0)) &&
      num(t.x, 0, 100) &&
      num(t.y, -12, 12) &&
      num(t.rotate, -360, 360) &&
      num(t.scale, 50, 140) &&
      typeof t.spin === "boolean" &&
      Array.isArray(t.frames) &&
      t.frames.length <= 6 &&
      t.frames.every((n) => num(n, 0, 100)),
  );
function parse(s: string): Project {
  if (s.length > 24000) throw Error();
  const d = JSON.parse(s);
  if (
    !valid(d) ||
    Object.keys(d).some((k) => !Object.hasOwn(initial, k)) ||
    d.tracks.some((t: Track) =>
      Object.keys(t).some((k) => !Object.hasOwn(track(0), k)),
    )
  )
    throw Error();
  return d;
}
type Save = { date: string; data: Project };
function read(): Save[] {
  const a = JSON.parse(localStorage.getItem(key) ?? "[]");
  if (
    !Array.isArray(a) ||
    a.some((v) => typeof v?.date !== "string" || !parse(JSON.stringify(v.data)))
  )
    throw Error();
  return a;
}
const clamp = (n: number, a = 0, b = 100) =>
  Math.min(b, Math.max(a, Math.round(n)));
function plan(d: Project) {
  const delay = stagger(d.gap),
    offset = utils.random({
      min: -d.jitter,
      max: d.jitter,
      seed: d.seed,
      perTarget: true,
    });
  return d.tracks.map((t, i) => ({
    label: t.label,
    color: t.color,
    start: t.start + delay(undefined, i, d.tracks),
    props: {
      left: [0, ...t.frames, clamp(t.x + offset())].map((x) => x + "%"),
      y: [0, t.y],
      scale: [1, t.scale / 100],
      ...(t.spin ? { rotate: [0, t.rotate] } : {}),
      duration: t.duration || d.duration,
    },
  }));
}
function source(d: Project, rows: ReturnType<typeof plan>) {
  return `// npm install animejs@5.1.0 · ES module · 已展开交错与种子随机值
import { createTimeline, spring } from 'animejs'
const rows = ${JSON.stringify(rows, null, 2).replaceAll("<", "\\u003c")}
const stage = document.createElement('div')
stage.style.cssText = 'background:#14233b;padding:12px 52px'
document.body.append(stage)
const timeline = createTimeline({ autoplay:false })
for (const row of rows) {
 const rail = document.createElement('div')
 rail.style.cssText = 'height:70px;display:flex;align-items:center'
 const tile = document.createElement('div')
 tile.style.cssText = 'position:relative;margin-left:-18px;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font:700 14px system-ui;color:#14233b'
 tile.style.background = row.color
 tile.textContent = Array.from(row.label).slice(0,2).join("")
 rail.append(tile)
 stage.append(rail)
 timeline.add(tile,{...row.props,ease:${d.curve === "spring" ? "spring({bounce:" + d.bounce / 100 + ", duration: row.props.duration}).ease" : JSON.stringify(d.curve)}},row.start)
}
${
  d.scroll
    ? `const box=document.createElement('div')
box.style.cssText='height:70px;overflow:auto'
box.tabIndex=0
const guide=document.createElement('div')
guide.textContent='滚动控制动画'
guide.style.height='400px'
box.append(guide)
stage.after(box)
box.onscroll=()=>timeline.seek(timeline.duration*Math.max(0,Math.min(1,(100*box.scrollTop/(box.scrollHeight-box.clientHeight)-${d.enter})/${d.leave - d.enter})))`
    : `if(matchMedia('(prefers-reduced-motion: reduce)').matches) timeline.seek(timeline.duration)
else timeline.play()`
}
export { timeline, stage }`;
}

const css = `
.rfx-workbench{--ink:var(--dk-action,#354dd7);--paper:var(--dk-surface,#fff);--line:var(--dk-outline,#78839a);--tint:var(--dk-subtle,#f4f6fb);container-type:inline-size;width:100%;max-width:1060px;min-width:0;margin:auto;color:var(--dk-text,#14192b);background:var(--paper);font:14px/1.55 var(--dk-font,system-ui);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.rfx-workbench *{box-sizing:border-box;min-width:0}
.rfx-workbench :is(input,select,button,textarea,summary){font:inherit;color:inherit;max-width:100%;min-height:var(--dk-control,44px);border:1px solid var(--line);border-radius:var(--dk-radius-sm,6px);background:var(--paper);padding:6px 10px;margin:0;accent-color:var(--ink)}
.rfx-workbench :is(button,summary){cursor:pointer;min-width:44px}
.rfx-workbench button:is(.go,[aria-pressed=true]){background:var(--ink);color:var(--dk-on-action,#fff);border-color:transparent}
.rfx-workbench button:enabled:hover{background:var(--dk-hover,#2639b3);color:var(--dk-on-action,white)}
.rfx-workbench button:enabled:active{background:var(--dk-pressed,#1f3089)}
.rfx-workbench button:disabled{opacity:.55;cursor:not-allowed}
.rfx-workbench :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:2px}
.rfx-workbench .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}
.rfx-workbench .grow{flex:1 1 110px}
.rfx-workbench .layout{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}
.rfx-workbench .panel{background:var(--tint);padding:12px;border-radius:10px}
.rfx-workbench .fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(116px,100%),1fr));gap:8px}
.rfx-workbench label{display:grid;gap:2px}
.rfx-workbench label :is(input,select),.rfx-workbench textarea{width:100%}
.rfx-workbench .stage{background:radial-gradient(#44526a 1px,transparent 1px) 0 0/18px 18px,#14233b;border-radius:12px;padding:12px 52px;overflow:hidden}
.rfx-workbench .lane{position:relative;display:flex;align-items:center;height:70px}
.rfx-workbench .lane:before{content:"";position:absolute;inset:50% 0 auto;border-top:1px dashed #8394b4}
.rfx-workbench .tile{display:grid;place-items:center;position:relative;margin-left:-18px;width:36px;height:36px;color:#14233b;font:bold 14px system-ui;border-radius:10px}
.rfx-workbench .tile[data-active=true]{box-shadow:0 0 18px #9be8ff66}
.rfx-workbench .handle{position:absolute;touch-action:none;transform:translate(-50%,-50%);border-radius:50%;background:transparent;border:2px dashed #fff;color:white;font-size:20px;cursor:move}
.rfx-workbench .line{flex:1;position:relative;background:var(--tint);height:20px;border-radius:4px}
.rfx-workbench .line i{position:absolute;top:0;height:100%;background:var(--ink);border-radius:4px}
.rfx-workbench .line b{position:absolute;top:-3px;height:26px;border-left:2px solid var(--dk-text,#14192b)}
.rfx-workbench summary{font-weight:600;line-height:30px}
.rfx-workbench details{margin-top:10px}
.rfx-workbench textarea{font:13px/1.6 var(--dk-mono,monospace)}
.rfx-workbench .scroll{height:72px;overflow:auto;background:var(--tint);padding:0 12px}
.rfx-workbench .scroll span{position:sticky;top:16px}
.rfx-workbench .error{color:var(--dk-error,#b22739)}
.rfx-workbench .track-name{width:82px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rfx-workbench .track-ms{width:62px;text-align:right}
.rfx-workbench .fields{margin-block:8px}
.rfx-workbench .layout-choice{display:none}
@container(max-width:330px){.rfx-workbench .bar:first-of-type .grow{flex-basis:100%}.rfx-workbench .bar button,.rfx-workbench .bar select{padding-inline:6px}.rfx-workbench .bar{gap:5px}}
@container(min-width:740px){.rfx-workbench .layout-choice{display:block}}
@container(min-width:740px){.rfx-workbench .layout:not(.stack){grid-template-columns:minmax(0,1fr) 298px}}
`;
export function MotionWorkbench() {
  const [d, set] = React.useState(initial),
    [past, back] = React.useState<Project[]>([]),
    [future, forward] = React.useState<Project[]>([]),
    [idx, select] = React.useState(0),
    [time, tick] = React.useState(0),
    [playing, run] = React.useState(false),
    [speed, rate] = React.useState(1),
    [loop, repeat] = React.useState(false),
    [stack, dock] = React.useState(false),
    [saves, list] = React.useState<Save[]>([]),
    [version, pick] = React.useState(0),
    [saved, mark] = React.useState(""),
    [msg, say] = React.useState("本机示例 · 无需登录"),
    [busy, busySet] = React.useState(false),
    [tool, mode] = React.useState("移动");
  const stage = React.useRef<HTMLDivElement>(null),
    timeline = React.useRef<ReturnType<typeof createTimeline> | null>(null),
    area = React.useRef<HTMLTextAreaElement>(null),
    file = React.useRef<HTMLInputElement>(null),
    scroll = React.useRef<HTMLDivElement>(null),
    drag = React.useRef<Project | null>(null),
    latest = React.useRef(d),
    loopRef = React.useRef(false),
    direction = React.useRef(1),
    clock = React.useRef(0),
    speedRef = React.useRef(1);
  latest.current = d;
  loopRef.current = loop;
  speedRef.current = speed;
  const i = Math.min(idx, d.tracks.length - 1),
    t = d.tracks[i],
    rows = React.useMemo(() => plan(d), [d]),
    total = Math.max(...rows.map((r) => r.start + r.props.duration)),
    json = JSON.stringify(d),
    code = React.useMemo(() => source(d, rows), [d, rows]);
  React.useEffect(() => {
    try {
      list(read());
    } catch {
      say("错误 · 本机记录不可读，请用 JSON 导入或导出");
    }
  }, []);
  React.useLayoutEffect(() => {
    const a = createTimeline({ autoplay: false });
    const tiles = stage.current!.querySelectorAll<HTMLElement>(".tile");
    rows.forEach((r, j) =>
      a.add(
        tiles[j],
        {
          ...r.props,
          ease:
            d.curve === "spring"
              ? spring({ bounce: d.bounce / 100, duration: r.props.duration })
                  .ease
              : d.curve,
        },
        r.start,
      ),
    );
    timeline.current = a;
    a.seek(total, true);
    tick(total);
    run(false);
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
    return () => {
      cancelAnimationFrame(clock.current);
      a.revert();
      timeline.current = null;
    };
  }, [d, rows, total]);
  function replace(n: Project) {
    set(n);
    say("已修改 · 可撤销");
  }
  function edit(p: Partial<Project>) {
    const n = { ...d, ...p };
    if (!valid(n)) return;
    back([...past.slice(-59), d]);
    forward([]);
    replace(n);
  }
  function update(p: Partial<Track>) {
    edit({ tracks: d.tracks.map((r, j) => (i === j ? { ...r, ...p } : r)) });
  }
  function undo() {
    if (past.length) {
      forward([d, ...future]);
      replace(past[past.length - 1]);
      back(past.slice(0, -1));
    }
  }
  function redo() {
    if (future.length) {
      back([...past, d]);
      replace(future[0]);
      forward(future.slice(1));
    }
  }
  function seek(n: number) {
    cancelAnimationFrame(clock.current);
    timeline.current?.seek(n, true);
    tick(Math.round(n));
    run(false);
  }
  function play(dir = 1) {
    cancelAnimationFrame(clock.current);
    if (!dir && playing) {
      run(false);
      return;
    }
    if (dir) direction.current = dir;
    if (!dir && time === 0) direction.current = 1;
    let pos = dir === 1 ? 0 : dir === -1 ? total : time,
      prev = performance.now();
    const frame = (now: number) => {
      const elapsed = Math.max(0, now - prev);
      prev = now;
      pos += direction.current * elapsed * speedRef.current;
      const end = direction.current === 1 ? pos >= total : pos <= 0;
      if (end)
        pos = loopRef.current
          ? direction.current === 1
            ? 0
            : total
          : direction.current === 1
            ? total
            : 0;
      timeline.current?.seek(pos, true);
      tick(Math.round(pos));
      if (end && !loopRef.current) {
        run(false);
        return;
      }
      clock.current = requestAnimationFrame(frame);
    };
    run(true);
    clock.current = requestAnimationFrame(frame);
  }
  function save() {
    try {
      const entry = { date: new Date().toISOString(), data: d },
        next = [entry, ...read()];
      localStorage.setItem(key, JSON.stringify(next));
      const check = read();
      if (JSON.stringify(check[0]) !== JSON.stringify(entry)) throw Error();
      list(check);
      mark(json);
      pick(0);
      say("本机 · " + entry.date.slice(11, 19) + " UTC");
    } catch {
      say("错误 · 无法保存，请导出 JSON 保留修改");
    }
  }
  function reopen() {
    const n = saves[version];
    if (n) {
      edit(n.data);
      select(0);
      mark(JSON.stringify(n.data));
      say("已打开本机版本 · 可撤销");
    }
  }
  async function load(f: File) {
    busySet(true);
    say("正在读取…");
    try {
      if (f.size > 24000) throw Error();
      const n = parse(await f.text());
      if (latest.current !== d) {
        say("读取期间有新修改，请重试");
        return;
      }
      edit(n);
      select(0);
      say("已导入 · 可撤销");
    } catch {
      say("错误 · 请选有效的工作台 JSON（≤ 24 KB），原稿已保留");
    } finally {
      busySet(false);
    }
  }
  function download(text: string, name: string) {
    try {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([text], { type: "text/plain;charset=utf-8" }),
      );
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      say("已请求下载 " + name);
    } catch {
      say("错误 · 下载不可用，请手动复制");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      say("代码已复制");
    } catch {
      area.current!.focus();
      area.current!.select();
      say("剪贴板不可用，已选中代码，请手动复制");
    }
  }
  function slider(
    label: string,
    n: number,
    min: number,
    max: number,
    fn: (n: number) => void,
    unit = "",
    step = 1,
  ) {
    return (
      <label>
        {label} {n}
        {unit}
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={n}
          onChange={(e) => fn(+e.target.value)}
        />
      </label>
    );
  }
  function btn(
    label: string,
    fn: () => void,
    disabled = false,
    primary = false,
  ) {
    return (
      <button
        type="button"
        className={primary ? "go" : ""}
        disabled={disabled}
        onClick={fn}
      >
        {label}
      </button>
    );
  }
  function move(e: React.PointerEvent<HTMLButtonElement>) {
    if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId))
      return;
    const b = e.currentTarget.parentElement!.getBoundingClientRect(),
      x = ((e.clientX - b.left) / b.width) * 100,
      y = e.clientY - b.top - b.height / 2;
    const patch =
      tool === "移动"
        ? { x: clamp(x), y: clamp(y, -12, 12) }
        : tool === "旋转"
          ? { rotate: clamp((x - 50) * 7.2, -360, 360), spin: true }
          : { scale: clamp(x + 45, 50, 140) };
    replace({
      ...d,
      tracks: d.tracks.map((r, j) => (i === j ? { ...r, ...patch } : r)),
    });
  }
  return (
    <section
      className="rfx-workbench"
      aria-label="动画轨道编辑器"
      onKeyDown={(e) => {
        const k = e.key.toLowerCase();
        if ((e.metaKey || e.ctrlKey) && k === "s") {
          e.preventDefault();
          save();
        }
        if ((e.target as HTMLElement).matches("input,textarea,select")) return;
        if ((e.metaKey || e.ctrlKey) && k === "z") {
          e.preventDefault();
          e.shiftKey ? redo() : undo();
        }
        if (k === "escape") seek(time);
      }}
    >
      <style>{css}</style>
      <div className="bar">
        <input
          aria-label="项目名"
          className="grow"
          maxLength={32}
          value={d.name}
          onChange={(e) => edit({ name: e.target.value })}
        />
        {btn("撤销", undo, !past.length)}
        {btn("重做", redo, !future.length)}
        {btn("保存版本", save, false, true)}
      </div>
      <div className="bar">
        <span className="grow" role="status">
          <strong>{saved === json ? "版本一致" : "未保存"}</strong> ·{" "}
          <span className={msg.startsWith("错误") ? "error" : ""}>{msg}</span>
        </span>
        <span className="layout-choice">
          {btn(stack ? "自动布局" : "上下布局", () => dock(!stack))}
        </span>
      </div>
      <div className={"layout" + (stack ? " stack" : "")}>
        <div>
          <div className="stage" ref={stage}>
            {rows.map((r, j) => (
              <div className="lane" key={j}>
                <div
                  className="tile"
                  data-active={j === i}
                  style={{ background: r.color }}
                >
                  {Array.from(r.label).slice(0, 2).join("")}
                </div>
                {i === j && !playing && time === total && (
                  <button
                    type="button"
                    className="handle"
                    title={tool + "终点"}
                    aria-label={"拖动" + tool + "终点"}
                    style={{
                      left: t.x + "%",
                      top: "calc(50% + " + t.y + "px)",
                    }}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      drag.current = d;
                    }}
                    onPointerMove={move}
                    onLostPointerCapture={() => {
                      if (drag.current && d !== drag.current) {
                        back([...past.slice(-59), drag.current]);
                        forward([]);
                      }
                      drag.current = null;
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        let delta = e.key === "ArrowRight" ? 1 : -1;
                        update(
                          tool === "移动"
                            ? { x: clamp(t.x + delta) }
                            : tool === "缩放"
                              ? { scale: clamp(t.scale + delta, 50, 140) }
                              : {
                                  spin: true,
                                  rotate: clamp(t.rotate + delta, -360, 360),
                                },
                        );
                      }
                    }}
                  ></button>
                )}
              </div>
            ))}
          </div>
          {d.scroll && (
            <div
              className="scroll"
              ref={scroll}
              tabIndex={0}
              onScroll={(e) => {
                const b = e.currentTarget;
                seek(
                  total *
                    Math.max(
                      0,
                      Math.min(
                        1,
                        ((100 * b.scrollTop) /
                          (b.scrollHeight - b.clientHeight) -
                          d.enter) /
                          (d.leave - d.enter),
                      ),
                    ),
                );
              }}
            >
              <div style={{ height: 400 }}>
                <span>
                  ↕ 在此滚动预览 · {d.enter}% 至 {d.leave}%
                </span>
              </div>
            </div>
          )}
          <div className="bar">
            {btn("重播", () => play(), false, true)}
            {btn(
              playing ? "暂停" : "继续",
              () => play(0),
              !playing && time === total,
            )}
            {btn("反向", () => play(-1))}
            <select
              aria-label="播放速度"
              value={speed}
              onChange={(e) => {
                rate(+e.target.value);
              }}
            >
              {[0.25, 0.5, 1, 2].map((n) => (
                <option key={n} value={n}>
                  {n}×
                </option>
              ))}
            </select>
            <button
              type="button"
              aria-pressed={loop}
              onClick={() => repeat(!loop)}
            >
              循环
            </button>
          </div>
          <div className="bar">
            <input
              aria-label="时间指针"
              className="grow"
              type="range"
              min={0}
              max={total}
              value={time}
              onChange={(e) => seek(+e.target.value)}
            />
            <span>
              {time} / {total} ms
            </span>
          </div>
          {rows.map((r, j) => (
            <div className="bar" key={j}>
              <button
                type="button"
                className="track-name"
                aria-pressed={i === j}
                onClick={() => {
                  select(j);
                  seek(total);
                }}
              >
                {j + 1} · {r.label || "轨道"}
              </button>
              <div className="line">
                <i
                  style={{
                    left: (r.start / total) * 100 + "%",
                    width: (r.props.duration / total) * 100 + "%",
                  }}
                />
                <b style={{ left: (time / total) * 100 + "%" }} />
              </div>
              <span className="track-ms">{r.start} ms</span>
            </div>
          ))}
          <div className="bar">
            {btn(
              "新增轨道",
              () => {
                edit({ tracks: [...d.tracks, track(rows.length)] });
                select(rows.length);
              },
              rows.length === 6,
            )}
            {btn(
              "删除所选",
              () => {
                edit({ tracks: d.tracks.filter((_, j) => j !== i) });
                select(Math.max(0, i - 1));
              },
              rows.length === 1,
            )}
          </div>
        </div>
        <div className="panel">
          <div className="fields">
            <label>
              轨道 {i + 1} · 标记
              <input
                maxLength={8}
                value={t.label}
                onChange={(e) => update({ label: e.target.value })}
              />
            </label>
            <label>
              颜色
              <input
                type="color"
                value={t.color}
                onChange={(e) => update({ color: e.target.value })}
              />
            </label>
            {slider("终点 X", t.x, 0, 100, (x) => update({ x }), "%")}
            {slider("偏移 Y", t.y, -12, 12, (y) => update({ y }), "px")}
            {slider(
              "缩放",
              t.scale,
              50,
              140,
              (scale) => update({ scale }),
              "%",
            )}
            {t.spin &&
              slider(
                "旋转",
                t.rotate,
                -360,
                360,
                (rotate) => update({ rotate }),
                "°",
              )}
            {slider(
              "延迟",
              t.start,
              0,
              4000,
              (start) => update({ start }),
              "ms",
              10,
            )}
            {slider(
              t.duration ? "独立时长" : "继承时长",
              t.duration || d.duration,
              200,
              5000,
              (duration) => update({ duration }),
              "ms",
              10,
            )}
          </div>
          <div className="bar">
            <select
              aria-label="拖动方式"
              value={tool}
              onChange={(e) => mode(e.target.value)}
            >
              {["移动", "旋转", "缩放"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
            {btn(t.spin ? "移除旋转" : "添加旋转", () =>
              update({ spin: !t.spin }),
            )}
            {t.duration > 0 && btn("恢复继承", () => update({ duration: 0 }))}
          </div>
          拖动虚线圈调整终点，或使用滑块。
          <details>
            <summary>中间关键帧 · {t.frames.length}</summary>
            {t.frames.map((n, j) => (
              <div key={j}>
                {slider(
                  "位置 " + (j + 1),
                  n,
                  0,
                  100,
                  (x) =>
                    update({
                      frames: t.frames.map((v, k) => (k === j ? x : v)),
                    }),
                  "%",
                )}
                <div className="bar">
                  {btn(
                    "复制帧",
                    () =>
                      update({
                        frames: [
                          ...t.frames.slice(0, j),
                          n,
                          ...t.frames.slice(j),
                        ],
                      }),
                    t.frames.length === 6,
                  )}
                  {btn("删除帧", () =>
                    update({ frames: t.frames.filter((_, k) => j !== k) }),
                  )}
                </div>
              </div>
            ))}
            {btn(
              "新增关键帧",
              () => update({ frames: [...t.frames, Math.round(t.x / 2)] }),
              t.frames.length === 6,
            )}
          </details>
        </div>
      </div>
      <details open>
        <summary>全局动画 · 缓动、交错与随机</summary>
        <div className="fields">
          <label>
            缓动
            <select
              value={d.curve}
              onChange={(e) => edit({ curve: e.target.value as Curve })}
            >
              {curves.map((c, j) => (
                <option key={c} value={c}>
                  {["减速", "线性", "加减速", "弹簧"][j]}
                </option>
              ))}
            </select>
          </label>
          {d.curve === "spring" &&
            slider("回弹", d.bounce, 0, 65, (bounce) => edit({ bounce }), "%")}
          {slider(
            "默认时长",
            d.duration,
            200,
            5000,
            (duration) => edit({ duration }),
            "ms",
            10,
          )}
          {slider("交错", d.gap, 0, 900, (gap) => edit({ gap }), "ms", 10)}
          {slider(
            "随机幅度",
            d.jitter,
            0,
            10,
            (jitter) => edit({ jitter }),
            "%",
          )}
          {slider("随机种子", d.seed, 1, 9999, (seed) => edit({ seed }))}
        </div>
        <div className="bar">
          {btn("换一组随机值", () =>
            edit({ seed: utils.random(1, 9999), jitter: d.jitter || 8 }),
          )}
          <button
            type="button"
            aria-pressed={d.scroll}
            onClick={() => edit({ scroll: !d.scroll })}
          >
            滚动控制
          </button>
          {d.scroll && (
            <>
              {slider("开始", d.enter, 0, 49, (enter) => edit({ enter }), "%")}
              {slider(
                "结束",
                d.leave,
                51,
                100,
                (leave) => edit({ leave }),
                "%",
              )}
            </>
          )}
        </div>
      </details>
      <div className="bar">
        <select
          className="grow"
          aria-label="本机版本"
          disabled={!saves.length}
          value={version}
          onChange={(e) => pick(+e.target.value)}
        >
          {!saves.length && <option>暂无本机版本</option>}
          {saves.map((v, j) => (
            <option value={j} key={j}>
              V{saves.length - j} · {v.data.name} ·{" "}
              {new Date(v.date).toLocaleString()}
            </option>
          ))}
        </select>
        {btn("重新打开", reopen, !saves.length)}
        {btn("导出 JSON", () => download(json, "motion.json"))}
        {btn("导入 JSON", () => file.current?.click(), busy)}
        <input
          type="file"
          hidden
          ref={file}
          accept=".json"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void load(f);
            e.target.value = "";
          }}
        />
      </div>
      <details>
        <summary>运行代码 · Anime.js 5.1.0</summary>
        <div className="bar">
          {btn("复制代码", copy)}
          {btn("下载 JS", () => download(code, "motion.mjs"))}
        </div>
        <textarea
          ref={area}
          readOnly
          rows={10}
          aria-label="动画代码"
          value={code}
        />
      </details>
      <details>
        <summary>本机存储与快捷键</summary>
        仅在当前浏览器保存，不连接账号或云端。换设备前导出 JSON。Ctrl / ⌘ + S
        保存，Ctrl / ⌘ + Z 撤销，加 Shift 重做，Esc
        暂停。标记在舞台只显示前两位。时间轴与随机值在导出代码中已展开。
      </details>
    </section>
  );
}
