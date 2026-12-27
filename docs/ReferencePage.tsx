import React from "react";
import { referenceEffects } from "../src/reference-effects/index";
import { Code } from "./Code";
const raw = import.meta.glob<string>("../src/reference-effects/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
export const referenceRows = referenceEffects.map((x) => {
  const source = raw["../src/reference-effects/" + x.sourceFile];
  const lib = source.match(/export\s+(?:function|const|class)\s+(\w+)/)?.[1];
  if (!lib) throw Error("Missing export " + x.sourceFile);
  return {
    ...x,
    source,
    lib,
    url: "?page=" + x.id,
    group: "实践 · " + x.category,
    help: "原创示例 · " + x.motion,
  };
});
export function ReferencePage({ id }: { id: string }) {
  const row = referenceRows.find((x) => x.id === id)!,
    View = row.Component;
  const usage =
    "import { " +
    row.lib +
    ' } from "@howeg/designkit/reference-effects/' +
    row.sourceFile.replace(/\.tsx$/, "") +
    '"\nimport "@howeg/designkit/styles.css"\n\nexport default function Example(){\n  return <' +
    row.lib +
    " />\n}";
  return (
    <article data-example={id}>
      {id==="refx-video-story" ? <div style={{minWidth:0,width:"100%"}}><View /></div> : <View />}
      {id==="refx-video-story" && <p>请将安装包 public/media 目录复制到页面同级的 media，或传入 wide 与 portrait 的媒体地址。</p>}
      <Code file="Example.tsx" text={usage} />
      <Code file={row.sourceFile} text={row.source} />
    </article>
  );
}
