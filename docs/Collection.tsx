import React, { Suspense, useState } from "react";
import {
  TextureEffect,
  textureEffects,
} from "@howeg/designkit/texture-effects";
import { Code } from "./Code";
import index from "./examples.json";
import local from "./local.json";
import { catalog } from "./interactions";
const modules = import.meta.glob<{ default: React.ComponentType }>(
  "./examples/*.jsx",
);
const examples = Object.fromEntries(
  Object.entries(modules).map(([k, f]) => [
    k.split("/").pop()!.slice(0, -4),
    React.lazy(f),
  ]),
);
const source = import.meta.glob<string>(
  [
    "./examples/*.jsx",
    "../src/visuals/*.tsx",
    "./paint/*.tsx",
    "./parts/*.tsx",
    "../src/interactions/*.tsx",
  ],
  { query: "?raw", import: "default" },
);
export function Source({ path }: { path: string }) {
  const [text, set] = useState(""),
    [attempt, retry] = useState(0),
    [error, fail] = useState(false);
  React.useEffect(() => {
    let active = true;
    fail(false);
    source[path]().then(
      (t) => {
        if (active) set(t);
      },
      () => {
        if (active) fail(true);
      },
    );
    return () => {
      active = false;
    };
  }, [path, attempt]);
  return error ? (
    <button onClick={() => retry(attempt + 1)}>重新载入源码</button>
  ) : text ? (
    <Code file={path.split("/").pop()} text={text} />
  ) : (
    <p role="status">正在读取源码…</p>
  );
}
export const refs = local
  .filter((x) => x.id.startsWith("affect-"))
  .map((x) => ({
    id: x.id,
    title: x.title.replace(" · AffectUI", ""),
    lib: "AffectUI · MIT",
    group: x.scene,
    url: "?ref=" + x.id,
    ref: x.id,
  }));
export const textures = textureEffects.map((x) => ({
  ...x,
  lib: "TextureEffect · " + x.category,
  group: "交互纹理",
  url: "?ref=" + x.id,
  ref: x.id,
}));
const names: Record<string, string> = {
  command: "行内命令搜索",
  toast: "开关与撤销",
  tooltip: "收入提示",
  number: "正负金额",
  carousel: "月度卡片",
  table: "区域排序",
  sortable: "清单排序",
  upload: "拖入文件",
  calendar: "单日选择",
  otp: "本地校验码",
  thumbhash: "渐进图片",
  save: "异步保存提示",
  query: "离线队列",
  uppy: "上传偏移量",
  boundary: "局部异常",
  fuse: "拼写容错",
  zod: "回车校验邮箱",
  zundo: "图层历史",
  idle: "会话锁定",
  avatars: "随机头像",
  "command-more": "命令与导航",
  "toast-more": "连续消息",
  "calendar-more": "日期范围与多选",
  "table-more": "分组与分页",
  "sortable-more": "跨列移动",
  "tooltip-more": "边缘避让",
};
export const oldDemos = Object.keys(index)
  .filter((id) => id.startsWith("lab-"))
  .map((id) => {
    const key = id.slice(4).replace("-more", ""),
      entry = catalog.find((x) => x.id === key)!;
    return {
      id,
      title: names[id.slice(4)],
      lib: entry.lib,
      group: category(key),
      ref: id,
      url: "?ref=" + id,
    };
  });
export function category(k: string) {
  if (/command|carousel/.test(k)) return "导航与布局";
  if (/^(table|number|thumbhash|avatars)$/.test(k)) return "内容展示";
  if (/otp|calendar|upload|zod|fuse/.test(k)) return "输入与验证";
  if (/query|uppy|idle|save|boundary/.test(k)) return "加载与恢复";
  return "操作与反馈";
}
export function motion(id: string, group: string) {
  const t = textures.find((x) => x.id === id);
  if (t) return "指针 · " + t.category;
  if (
    /wave|orbit|glow|marquee|spinner|loader|skeleton|beam|cloud|grid-background|progress|wheel/.test(
      id,
    )
  )
    return "循环与流动";
  if (/number|ticker|ledger|zundo|text-reveal/.test(id)) return "数字与文字";
  if (/drag|sort|resize|carousel|scroll|cover-flow|slider|resizable/.test(id))
    return "拖动与滑移";
  if (
    /tooltip|popover|dialog|command|menu|hover|toast|calendar|date|select|notification|projects|nav/.test(
      id,
    )
  )
    return "浮现与展开";
  if (/button|reaction|switch|check|toggle|segmented|rating|otp|color/.test(id))
    return "点击与切换";
  if (group === "插画") return "图形与场景";
  if (group === "接入") return group;
  return "状态与布局";
}
const aliases: Record<string, string> = {
  "demo-avatars": "IdentityAvatar",
  "demo-boundary": "RecoveryBoundary",
  "demo-calendar": "DatePicker",
  "demo-carousel": "Gallery",
  "demo-command": "CommandMenu",
  "demo-fuse": "useMatches",
  "demo-idle": "useIdleLogout IdleGuard",
  "demo-number": "Amount",
  "demo-otp": "VerificationCode",
  "demo-query": "useRequest RequestScope RequestView",
  "demo-save": "useSave SaveAction",
  "demo-sortable": "SortBoard",
  "demo-table": "GridTable",
  "demo-thumbhash": "encodePreview PreviewImage",
  "demo-toast": "NoticeStack useNotices",
  "demo-tooltip": "FloatingPanel",
  "demo-upload": "FilePicker",
  "demo-uppy": "ResumableUpload useTransfer TransferOptions Tus 续传",
  "demo-zod": "useValidation",
  "demo-zundo": "useHistory",
  ledger: "数据表格 DataTable RollingNumber Tooltip Toast 数字 提示",
  projects: "Button 按钮 Field 输入框 Dialog 对话框 Toast",
  ai: "Accordion 折叠面板 TaskProgress 进度 ToolCall 工具调用 ActionApproval 审批",
  patterns: "Layout 布局",
  forms: "OTP 验证码 Field 输入框",
  date: "Calendar Dropzone 日期 文件",
  sort: "Sortable Carousel 排序 轮播",
  nav: "Navigation CommandPalette 导航 命令",
};
export function keywords(x: {
  id: string;
  title: string;
  group: string;
  lib: string;
}) {
  const tag = motion(x.id, x.group);
  return [
    x.title,
    x.group,
    x.lib,
    x.id,
    x.id.replaceAll("-", " "),
    x.id.replaceAll("-", ""),
    aliases[x.id],
    x.group !== "接入" ? "示例 代码 源代码 源码 实现" : "",
    tag !== "状态与布局" && tag !== "接入" ? "动画 动效 motion animation" : "",
    x.id.startsWith("affect-")
      ? x.id.endsWith("-clean")
        ? "简洁 清爽"
        : "经典 原版"
      : "",
    x.id.startsWith("lab-")
      ? catalog.find((i) => i.id === x.id.slice(4).replace("-more", ""))?.title
      : "",
    tag,
    x.id.startsWith("texture") ? "纹理 TextureEffect" : "",
    x.id.startsWith("affect") ? "组件 样式 实现 源码" : "",
    x.id.startsWith("lab") ? "示例 交互 源码" : "",
  ]
    .join(" ")
    .toLowerCase();
}
export function Collection({ id }: { id: string }) {
  const t = textures.find((x) => x.id === id);
  const [paused, pause] = useState(false),
    [speed, set] = useState(1);
  if (t)
    return (
      <>
        <TextureEffect
          effect={id}
          paused={paused}
          speed={speed}
          style={{ height: 360, borderRadius: 16, background: "#151922" }}
          color="#cefa77"
        />
        <div className="dk-tools">
          <button className="dk-button" onClick={() => pause(!paused)}>
            {paused ? "继续" : "暂停"}
          </button>
          <label>
            速度 ×{speed}{" "}
            <input
              type="range"
              min={0.25}
              max={2}
              step={0.25}
              value={speed}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
        </div>
        <Code
          file="Texture.tsx"
          text={`import { TextureEffect } from "@howeg/designkit/texture-effects"

export default function Example() {
  return <TextureEffect effect="${id}" paused={${paused}}
    speed={${speed}} color="#cefa77"
    style={{ height: 360, borderRadius: 16, background: "#151922" }} />
}`}
        />
        <p className="hint">
          DesignKit 独立绘制 · 参考 Textures
          的交互类型，未包含原站素材或付费实现。以下单文件含绘制、交互与清理逻辑，可独立使用。
        </p>
        <Source path={"./paint/" + id.slice(8) + ".tsx"} />
      </>
    );
  const Sample = examples[id];
  const data = index[id as keyof typeof index];
  return (
    <>
      <article data-example={id}>
        <div
          className="live-sample"
          data-theme={id.startsWith("lab-") ? "light" : undefined}
        >
          <Suspense fallback={<p role="status">载入组件…</p>}>
            <Sample />
          </Suspense>
        </div>
        <Source path={"./examples/" + id + ".jsx"} />
      </article>
      {"file" in data ? (
        <>
          <p className="hint">
            AffectUI · Florian Höller · MIT · d694347 ·
            保留文件头许可。插画中的商标归各自所有。直接复制实现时，将示例的包导入改为同目录文件。依赖{" "}
            {data.packages.map((p) => p.name + "@" + p.version).join("、")}。{" "}
            <a href={data.href} rel="noreferrer" target="_blank">
              上游文件
            </a>
          </p>
          <Source path={"../src/visuals/" + data.file} />
        </>
      ) : (
        <p className="hint">
          DesignKit · 独立交互示例，业务结果仅在内存模拟。
          <a
            href={
              location.protocol === "file:"
                ? "#demo-" + id.slice(4).replace("-more", "")
                : "?page=interactions&demo=" + id.slice(4).replace("-more", "")
            }
          >
            查看对应封装
          </a>{" "}
          {data.packages
            .map((p) => p.name + " " + p.version + " · " + p.license)
            .join(" / ")}
        </p>
      )}
    </>
  );
}
