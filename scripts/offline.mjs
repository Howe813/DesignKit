// Produce a double-clickable edition. The offline app has no module fetches.
import { build } from "vite";
import fs from "node:fs";
import {createRequire} from "node:module";
const nodePaths=createRequire(import.meta.url).resolve.paths("react");
const dir = "offline-1.5.0";
fs.mkdirSync(dir, { recursive: true });
fs.cpSync("public/media",dir+"/media",{recursive:true});
const dependencies = new Set();
for (const input of ["index.html", "native.html"]) {
  const result = await build({
    configFile: false,
    base: "./",
    build: {
      write: false,
      reportCompressedSize: false,
      assetsInlineLimit: 1e7,
      cssCodeSplit: false,
      modulePreload: false,
      rollupOptions: { input, output: { inlineDynamicImports: true } },
    },
  });
  for (const chunk of result.output.filter((x) => x.type === "chunk")) {
    for (const file of Object.keys(chunk.modules)) {
      const name = file
        .replaceAll("\\", "/")
        .match(/\/node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1];
      if (name && /^(?:@[a-z0-9_-]+\/)?[a-z0-9_.-]+$/i.test(name))
        dependencies.add(name);
    }
  }
  const html = result.output.find((x) => x.fileName === input).source;
  const css = result.output
    .filter((x) => x.fileName.endsWith(".css"))
    .map((x) => x.source)
    .join("\n");
  const js = result.output.find((x) => x.type === "chunk").code;
  const doc = html
    .replace(/<script[^>]+src=[^>]+><\/script>/g, "")
    .replace(/<link[^>]+stylesheet[^>]+>/g, "")
    .replace("<body", () => "<style>" + css + "</style><body")
    .replace(
      "</body>",
      () =>
        '<script type="module">' +
        js.replace(/<\/script/gi, "<\\/script") +
        "</script></body>",
    )
    .replace('action="./"', 'action="./index.html"')
    .replace('href="./?page=start"', 'href="./index.html#start"')
    .replace('href="/native.html"', 'href="./native.html"');
  if (/<script [^>]*src="\.\/assets|<link[^>]*href="\.\/assets/.test(doc))
    throw Error(input);
  fs.writeFileSync(dir + "/" + input, doc);
}

let licenses = fs.readFileSync("THIRD_PARTY.md", "utf8");
for (const name of [...dependencies].sort()) {
  const base = nodePaths.find(p=>fs.existsSync(p+"/"+name+"/package.json"))+"/"+name+"/";
  const pkg = JSON.parse(fs.readFileSync(base + "package.json"));
  const file = fs
    .readdirSync(base)
    .find((x) => /^licen[cs]e(?:\.[a-z]+)?$/i.test(x));

  if (licenses.includes("## " + name + " ")) continue;
  let notice = file ? fs.readFileSync(base + file, "utf8") : "";
  if (name === "wildcard" || name === "mime-match")
    notice = fs
      .readFileSync(base + "README.md", "utf8")
      .split("## License(s)")[1];
  if (name.startsWith("embla-carousel"))
    notice =
      "Embla Carousel - Copyright © 2019-present. See embla-carousel-react above for the shared David Jerleke MIT license.";
  if (!notice) throw Error("Missing notice " + name);
  licenses +=
    "\n\n## " +
    name +
    " " +
    pkg.version +
    " (" +
    pkg.license +
    ")\n\n" +
    notice;
}
fs.writeFileSync(dir + "/NOTICES.txt", licenses);
