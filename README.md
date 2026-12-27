# DesignKit

[下载离线手册（ZIP）](https://github.com/Howe813/DesignKit/releases/download/v1.5.0/DesignKit-1.5.0-offline.zip) · [下载 React 组件包（TGZ）](https://github.com/Howe813/DesignKit/releases/download/v1.5.0/howeg-designkit-1.5.0.tgz) · [SHA-256 校验清单](https://github.com/Howe813/DesignKit/releases/download/v1.5.0/DesignKit-1.5.0-SHA256.txt)

[English](README.en.md) · [v1.5.0 发行说明](https://github.com/Howe813/DesignKit/releases/tag/v1.5.0) · [组件与动效选型](guides/catalog.md) · [接入、升级与贡献](guides/integration.md)

DesignKit 为 React + TypeScript 开发者提供可安装的界面组件和一套中文离线手册。设计师可以直接试交互、比较动效，开发者可以在同一页查看用法和实现。

## 打开手册，试三个操作

完整解压 `DesignKit-1.5.0-offline.zip`，保留 `media/`，用新版 Chrome 打开 `index.html`。无需启动服务。电脑用目录筛选，手机先点左上角菜单。搜索下表中的名称或导出名。

| 场景 | 示例 | 试一试 |
| --- | --- | --- |
| 分配尾差 | 账单均分 · `SharedCost` | 点「增加一人」，检查 128.41 元分给三人时的余分提示 |
| 为文件加操作 | 文件快捷菜单 · `FileActions` | 电脑聚焦文件后按 Shift+F10，手机长按文件或点菜单 |
| 做滚动叙事 | 视频分镜漫游 · `VideoStory` | 点「食甚」，再滚动画面。窄容器切换到竖版，减动模式显示分镜图 |

**1.5.0 新增 80 个实践示例，合计 97 个**，保留 [1.4.0](https://github.com/Howe813/DesignKit/releases/tag/v1.4.0) 的 17 个。可按[场景与导出名](guides/catalog.md)选型。动画轨道编辑器在浏览器本机保存，跨设备请导出 JSON。

## 在现有项目试用

从同一版本下载 **`howeg-designkit-1.5.0.tgz`**，放在应用的 `package.json` 旁。使用 Node.js 22.12+、npm、同版本的 React 与 React DOM（18.3 或 19）及匹配的类型包。应用需要支持 ESM 和 CSS 导入。包从本地文件安装，未发布到 npm，依赖需要网络或本地缓存。

```sh
npm install ./howeg-designkit-1.5.0.tgz
```

如果项目尚未安装 React，使用下列 React 19 命令代替上一步，并确保项目已配置对应的 TypeScript 类型。

```sh
npm install react@19 react-dom@19 ./howeg-designkit-1.5.0.tgz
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

## 选择交付物

| 需求 | 入口 |
| --- | --- |
| 比较不同操作和参数 | 离线 ZIP 中的 `index.html`、`variants.tsv` |
| 确认组件名、导入路径和属性 | [导出清单](catalog/exports.tsv) 和安装包内的 TypeScript 声明 |
| 从旧版迁移、修改源码或提交问题 | [维护指南](guides/integration.md) |
| 核对依赖和署名 | [权利说明](release-prep/RIGHTS.md)、[第三方声明](THIRD_PARTY.md) 和 ZIP 中的 `NOTICES.txt`、`SOURCES.md` |

手册中的上传、验证和请求示例使用演示数据。接入真实业务前，请自行配置服务端、权限和错误处理。

公开可见不构成开源授权。自有源码未授予外部再分发许可，详见[权利与第三方材料](guides/integration.md)。

项目设计规则随完整源码提供。参阅[安装与检索设计规则](guides/integration.md#在项目中检索设计规则)。
