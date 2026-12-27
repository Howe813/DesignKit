import React from "react";
import { DataTable } from "@howeg/designkit";
import { Code } from "./Code";
import nativeSource from "../native.html?raw";
import tokens from "../tokens/tokens.json";
import designUrl from "../DESIGN.md?url";
import adapterUrl from "../adapters/README.md?url";
export function Tokens() {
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
    </>
  );
}
export function Start() {
  return (
    <>
      <section>
        <h2>安装本地包</h2>
        <p>
          将 tgz
          放在使用项目的根目录，执行第二条安装命令。已有源码时可用第一组命令重新打包。
        </p>
        <Code text={"npm ci\nnpm run build\nnode scripts/pack.mjs"} />
        <Code
          text={"npm install ./howeg-designkit-1.5.0.tgz react react-dom"}
        />
      </section>
      <section>
        <h2>动效与交互</h2>
        <p>
          按需导入单项组件，使用 defaultVariant
          设定初始选项。源码区依次展示用法、实现、公共舞台与所需样式。引擎演示中标为全局的操作会暂时改变同页动画。
        </p>
        <Code
          text={
            'import { AnimeSvgMorphto } from "@howeg/designkit/motion/AnimeSvgMorphto"\nimport "@howeg/designkit/styles.css"\n\nexport default function Example(){\n  return <AnimeSvgMorphto defaultVariant="多边形" />\n}'
          }
        />
        <h2>实践组件</h2>
<p>97 个独立示例包括 15 个参考 BoardUI 交互的原创组件。编辑器版本仅存本机。视频分镜需将包内 public/media 复制到页面同级的 media，或传入横竖轨地址。</p>
<Code text={'import { DispatchInbox } from "@howeg/designkit/reference-effects/dispatch"\nimport "@howeg/designkit/styles.css"\n\nexport default function Example(){ return <DispatchInbox /> }'}/>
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
          file="native.html"
          text={nativeSource.replace(
            /<!-- manual -->[\s\S]*?<!-- end -->/g,
            "",
          )}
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
