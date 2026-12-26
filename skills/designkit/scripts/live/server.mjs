import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { once } from "node:events";
// Only serve the built handbook entry and its exact JS and CSS assets.
export async function serve(dir, id) {
  const raw = readFileSync(resolve(dir, "index.html"), "utf8");
  if (!raw.includes("<title>DesignKit 组件手册</title>"))
    throw Error("Expected DesignKit build output");
  const html = raw.replace(
    "<title>",
    `<script>
 const memory=new Map();
 Object.defineProperty(window,'localStorage',{value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v))}});
 window.__dkReview='${id}';
 </script><title>`,
  );
  const assets = new Map();
  for (const [, name] of raw.matchAll(
    /(?:src|href)="\/(assets\/[\w-]+\.(?:css|js))"/g,
  ))
    assets.set("/" + name, readFileSync(resolve(dir, name)));
  if (!assets.size) throw Error("Missing assets");
  const http = createServer((req, res) => {
    const target = req.url.split("?")[0];
    if (req.method !== "GET" || (target !== "/" && !assets.has(target))) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; form-action 'none'; base-uri 'none'",
    );
    res.setHeader("Cache-Control", "no-store");
    res.setHeader(
      "Content-Type",
      (target === "/"
        ? "text/html"
        : target.endsWith(".js")
          ? "text/javascript"
          : "text/css") + "; charset=utf-8",
    );
    res.end(target === "/" ? html : assets.get(target));
  });
  http.listen(0, "127.0.0.1");
  await once(http, "listening");
  return {
    url: "http://127.0.0.1:" + http.address().port + "/",
    close: () => {
      http.close();
      http.closeAllConnections();
    },
  };
}
