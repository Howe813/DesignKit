# DesignKit

[Offline handbook (ZIP)](https://github.com/Howe813/DesignKit/releases/download/v1.5.0/DesignKit-1.5.0-offline.zip) · [React package (TGZ)](https://github.com/Howe813/DesignKit/releases/download/v1.5.0/howeg-designkit-1.5.0.tgz) · [SHA-256](https://github.com/Howe813/DesignKit/releases/download/v1.5.0/DesignKit-1.5.0-SHA256.txt)

[中文](README.md) · [v1.5.0 release notes](https://github.com/Howe813/DesignKit/releases/tag/v1.5.0) · [Scenario and API index (Chinese)](guides/catalog.md) · [Integration and migration (Chinese)](guides/integration.md)

DesignKit pairs React components with a Chinese offline handbook. Designers can compare interactions in a browser. Developers can inspect the implementation and use the same example in a TypeScript application.

The ZIP is for offline browsing and the TGZ is for installation. To build or preview the handbook from source, use the full [source tree](https://github.com/Howe813/DesignKit/tree/v1.5.0) and follow the [build guide](guides/integration.md).

## Try the handbook

Extract **DesignKit-1.5.0-offline.zip** with its `media/` folder and open `index.html` in a recent Chrome browser. No server is required. On a phone, open the top-left menu first. Search by export name.

- **SharedCost** — press 增加一人 to split ¥128.41 three ways and check the remaining cent.
- **FileActions** — focus the file and press Shift+F10. Use ↑ and ↓ to move and Esc to close. On touch screens, long-press or tap the menu.
- **VideoStory** — scroll inside the eclipse scene or focus it and use ←, →, Home and End. Containers up to 600 CSS pixels wide use the portrait track when supplied. Reduced motion uses stills.

Version 1.5.0 adds 80 [practical examples](catalog/reference-effects.tsv) to the 17 from [1.4.0](https://github.com/Howe813/DesignKit/releases/tag/v1.4.0), for 97 total. Search **MotionWorkbench** to edit keyframes. 保存版本 saves in this browser only. Export JSON to move your work. There is no cloud sync, hosted editor or private Kit integration.

For **VideoStory**, copy the installed package’s `public/media/` contents into your app’s public `media/` directory. The defaults resolve relative to the page. For nested routes pass explicit `wide` and `portrait` tracks with video URLs and poster arrays as shown in the [integration guide](guides/integration.md).

The 359 Anime.js lessons and 556 addressable states are counted separately. Open `coverage.html` for the API index. Source mappings include simplified equivalents, existing behavior and 51 restricted BoardUI references listed for identification only. See `SOURCES.md` in the ZIP for licensing boundaries.

## Install in an existing app

Use Node.js 22.12+, npm, matching React and React DOM versions (18.3 or 19), matching React types and a bundler with ESM and CSS support. Place **howeg-designkit-1.5.0.tgz** from the same release beside your application's `package.json`. DesignKit is distributed as a local archive and has no npm registry release. Installation needs access to the dependencies or a populated cache.

```sh
npm install ./howeg-designkit-1.5.0.tgz
```

For an app without React, use this command instead and install the matching React types.

```sh
npm install react@19 react-dom@19 ./howeg-designkit-1.5.0.tgz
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

Project design rules ship with the full source tree. See [installation and search instructions](guides/integration.md#在项目中检索设计规则) (Chinese).

The source tree keeps the [Mose](catalog/mose-sources.tsv), [BoardUI](catalog/board-sources.tsv) and [editor](catalog/editor-sources.tsv) reference tables in `catalog/`. In the extracted handbook, all three files are beside `index.html`.
