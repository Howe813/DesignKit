# DesignKit 1.4.0

React + TypeScript · ESM

将下载的 `howeg-designkit-1.4.0.tgz` 放在应用的 `package.json` 旁，执行以下命令。使用 Node.js 22.12+、npm、同版本的 React 和 React DOM（18.3 或 19），并配置匹配的 React 类型、ESM 和 CSS 导入。依赖需要网络或缓存。

Place the downloaded archive beside your app’s `package.json`. Use Node.js 22.12+, npm, matching React and React DOM versions (18.3 or 19), matching React types, and a bundler with ESM and CSS support. Dependencies require network access or a populated cache.

```sh
npm install ./howeg-designkit-1.4.0.tgz
```

将以下代码放入应用已挂载的 `App.tsx`。输入项目名即可启用清空按钮。

Use this as your mounted `App.tsx`. Enter a project name to enable Clear.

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

构建和预览手册需要完整源码。Building and previewing the handbook requires the full source tree.

[中文文档](https://github.com/Howe813/DesignKit/blob/v1.4.0/README.md) · [English](https://github.com/Howe813/DesignKit/blob/v1.4.0/README.en.md) · [Integration](https://github.com/Howe813/DesignKit/blob/v1.4.0/guides/integration.md) · [API](https://github.com/Howe813/DesignKit/blob/v1.4.0/guides/catalog.md)

DesignKit 自有代码保留所有权利，未授予开源或外部再分发许可。第三方代码适用各自许可，请保留随包提供的 `THIRD_PARTY.md` 中适用的版权与许可声明。

All rights reserved for DesignKit’s own code. No open-source or external redistribution license is granted. Third-party code remains under its respective licenses. Retain the applicable copyright and license notices in the included `THIRD_PARTY.md`.
