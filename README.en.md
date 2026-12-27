# DesignKit

[Offline handbook (ZIP)](https://github.com/Howe813/DesignKit/releases/download/v1.4.0/DesignKit-1.4.0-offline.zip) · [React package (TGZ)](https://github.com/Howe813/DesignKit/releases/download/v1.4.0/howeg-designkit-1.4.0.tgz) · [SHA-256](https://github.com/Howe813/DesignKit/releases/download/v1.4.0/DesignKit-1.4.0-SHA256.txt)

[中文](README.md) · [v1.4.0 release notes](https://github.com/Howe813/DesignKit/releases/tag/v1.4.0) · [Scenario and API index (Chinese)](guides/catalog.md) · [Integration and migration (Chinese)](guides/integration.md)

DesignKit pairs React components with a Chinese offline handbook. Designers can compare interactions in a browser. Developers can inspect the implementation and use the same example in a TypeScript application.

The ZIP is for offline browsing and the TGZ is for installation. To build or preview the handbook from source, use the full [source tree](https://github.com/Howe813/DesignKit/tree/v1.4.0) and follow the [build guide](guides/integration.md).

## Try a motion example

Extract **DesignKit-1.4.0-offline.zip** from the v1.4.0 release and open `index.html` in a recent Chrome browser. No server or package installation is required. Open **Anime.js 动效**, replace `anime-` in the directory filter with `morphTo`, open **形状变形** (shape morphing), select **多边形** (polygon) and press **重播** (replay). With reduced motion enabled, use **播放一次** (play once). Scroll down for usage and implementation.

Open `coverage.html` to browse by API. Use `interactions.tsv` for application workflows, `variants.tsv` for presets and `exports.tsv` for import paths. The 359 Anime.js lessons cover 556 addressable states. The handbook also includes 17 [reference effects](catalog/reference-effects.tsv) and retains 215 earlier entries. The editor exercise uses public APIs only. Private kits and hosted editor services are outside this release.

## Install in an existing app

Use Node.js 22.12+, npm, matching React and React DOM versions (18.3 or 19), matching React types and a bundler with ESM and CSS support. Place **howeg-designkit-1.4.0.tgz** from the same release beside your application's `package.json`. DesignKit is distributed as a local archive and has no npm registry release. Installation needs access to the dependencies or a populated cache.

```sh
npm install ./howeg-designkit-1.4.0.tgz
```

For an app without React, use this command instead and install the matching React types.

```sh
npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
```

Use this as your mounted `App.tsx`. Type a project name to enable Clear, then click it to reset the field.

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

The stylesheet includes tokens. Set `data-theme="dark"` or `data-theme="light"` on the document root to override the system theme. Check keyboard access, visible focus, touch controls and reduced motion in your application. Supply your own backend for uploads, verification and persistence. Keep [third-party notices](THIRD_PARTY.md) with redistributed material where required. Check permissions for code, logos and artwork individually.

See [rights](release-prep/RIGHTS.md), [sources](release-prep/SOURCES.md) and the [export list](catalog/exports.tsv). Public visibility grants no open-source license. No permission for external redistribution of DesignKit’s own source code has been granted. Third-party code remains subject to its respective licenses. Trademarks and artwork belong to their respective owners.
