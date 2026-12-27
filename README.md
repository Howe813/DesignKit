# DesignKit

[下载离线手册（ZIP）](https://github.com/Howe813/DesignKit/releases/download/v1.4.0/DesignKit-1.4.0-offline.zip) · [下载 React 组件包（TGZ）](https://github.com/Howe813/DesignKit/releases/download/v1.4.0/howeg-designkit-1.4.0.tgz) · [SHA-256 校验清单](https://github.com/Howe813/DesignKit/releases/download/v1.4.0/DesignKit-1.4.0-SHA256.txt)

[English](README.en.md) · [v1.4.0 发行说明](https://github.com/Howe813/DesignKit/releases/tag/v1.4.0) · [组件与动效选型](guides/catalog.md) · [接入、升级与贡献](guides/integration.md)

DesignKit 为 React + TypeScript 开发者提供可安装的界面组件和一套中文离线手册。设计师可以直接试交互、比较动效，开发者可以在同一页查看用法和实现。

需要自行构建手册时，请下载完整源码并按[构建说明](guides/integration.md)操作。ZIP 用于离线浏览，TGZ 用于安装到应用。

## 先试一个动效

下载并完整解压 `DesignKit-1.4.0-offline.zip`，用新版 Chrome 打开 `index.html`。无需安装或启动服务。

1. 点击「Anime.js 动效」，把目录筛选框里的 `anime-` 替换为 `morphTo`，打开「形状变形」。切换「曲线」和「多边形」，点击「重播」比较轮廓变化。开启系统减动时，先点「播放一次」。
2. 向下查看用法和实现。想按原始 API 查找时，打开同目录的 `coverage.html`。
3. 做业务页面时，按功能搜索「命令」或「文件」，也可直接查[场景表](guides/catalog.md)。

## 在现有项目试用

从同一版本下载 **`howeg-designkit-1.4.0.tgz`**，放在应用的 `package.json` 旁。使用 Node.js 22.12+、npm、同版本的 React 与 React DOM（18.3 或 19）及匹配的类型包。应用需要支持 ESM 和 CSS 导入。包从本地文件安装，未发布到 npm，依赖需要网络或本地缓存。

```sh
npm install ./howeg-designkit-1.4.0.tgz
```

如果项目尚未安装 React，使用下列 React 19 命令代替上一步，并确保项目已配置对应的 TypeScript 类型。

```sh
npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
```

把下面的代码放进应用已挂载的 `App.tsx`。输入项目名后，Clear 按钮会启用，点击后清空输入框。

```tsx
import { useState } from "react"
import { Button, Field } from "@howeg/designkit"
import "@howeg/designkit/styles.css"

export default function App() {
  const [name, setName] = useState("")
  return (
    <div className="dk">
      <Field label="Project" value={name}
        onChange={event => setName(event.target.value)} />
      <Button variant="primary" disabled={!name}
        onClick={() => setName("")}>Clear</Button>
    </div>
  )
}
```

`styles.css` 已包含令牌。只用设计变量、配置深色主题或排查样式问题，见[接入指南](guides/integration.md)。

## 1.4.0 更新

新增 [359 个 Anime.js 教学入口](catalog/variants.tsv) 和 [17 个独立效果](catalog/reference-effects.tsv)，保留 215 条旧手册入口。教学入口共含 556 个可定位状态，详见[计数说明](guides/catalog.md)。

## 选择交付物

| 需求 | 入口 |
| --- | --- |
| 比较不同操作和参数 | 离线 ZIP 中的 `index.html`、`variants.tsv` |
| 确认组件名、导入路径和属性 | [导出清单](catalog/exports.tsv) 和安装包内的 TypeScript 声明 |
| 从旧版迁移、修改源码或提交问题 | [维护指南](guides/integration.md) |
| 核对依赖和署名 | [权利说明](release-prep/RIGHTS.md)、[第三方声明](THIRD_PARTY.md) 和 ZIP 中的 `NOTICES.txt`、`SOURCES.md` |

手册中的上传、验证和请求示例使用演示数据。接入真实业务前，请自行配置服务端、权限和错误处理。

公开可见不构成开源授权。自有源码未授予外部再分发许可，详见[权利与第三方材料](guides/integration.md)。
