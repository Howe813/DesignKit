import { randomUUID } from "node:crypto";
// Same-origin, ephemeral fixtures. Only accept synthetic test bytes on loopback.
export function fixtures(server) {
  const uploads = new Map(),
    records = new Map();
  server.middlewares.use("/__dk", async (req, res) => {
    const end = (code, body = "") => {
      res.statusCode = code;
      res.end(body);
    };
    const url = new URL(req.url, "http://127.0.0.1"),
      path = url.pathname,
      key = req.headers["x-dk-demo"];
    if (
      !/^127\.0\.0\.1:\d+$/.test(req.headers.host) ||
      req.socket.remoteAddress !== "127.0.0.1" ||
      (req.headers.origin &&
        req.headers.origin !== "http://" + req.headers.host) ||
      typeof key !== "string" ||
      !/^[\w-]{1,64}$/.test(key)
    )
      return end(403);
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Server-Timing", "fixture;desc=" + key);
    if (records.size > 500) records.clear();
    const record = records.get(key) ?? { events: [], saved: "", exits: 0 };
    records.set(key, record);
    if (path === "/state") return end(200, JSON.stringify(record));
    const offset = Number(req.headers["upload-offset"]);
    record.events.push([req.method, path, offset]);
    if (record.events.length > 100) record.events.shift();
    if (path === "/files/" && req.method === "POST") {
      if (uploads.size >= 100) return end(429);
      const length = Number(req.headers["upload-length"]);
      if (!(length > 0 && length <= 1048576)) return end(413);
      const id = "/files/" + randomUUID();
      uploads.set(id, { key, length, bytes: 0 });
      setTimeout(() => uploads.delete(id), 600000).unref();
      res.setHeader("Tus-Resumable", "1.0.0");
      res.setHeader("Location", "/__dk" + id);
      return end(201);
    }
    const u = uploads.get(path);
    if (u && u.key === key) {
      res.setHeader("Tus-Resumable", "1.0.0");
      if (req.method === "HEAD") {
        res.setHeader("Upload-Offset", u.bytes);
        res.setHeader("Upload-Length", u.length);
        record.resumedAt = u.bytes;
        u.resumed = true;
        return end(200);
      }
      if (req.method === "DELETE") {
        uploads.delete(path);
        return end(204);
      }
      if (req.method !== "PATCH" || u.bytes !== offset) return end(409);
      if (offset > 0 && !u.resumed) {
        req.socket.destroy();
        return;
      }
      let n = 0;
      try {
        for await (const chunk of req) {
          n += chunk.length;
          if (n + offset > u.length) return end(413);
          if (chunk.some((b, i) => b !== (offset + n - chunk.length + i) % 251))
            return end(422);
        }
      } catch {
        return;
      }
      await new Promise((done) => setTimeout(done, 180));
      if (u.bytes !== offset) return end(409);
      u.bytes += n;
      record.bytes = u.bytes;
      res.setHeader("Upload-Offset", u.bytes);
      return end(204);
    }
    if (!["/save", "/read", "/logout"].includes(path)) return end(404);
    await new Promise((done) => setTimeout(done, 300));
    if (!record[path]) {
      record[path] = true;
      return end(503);
    }
    if (path === "/save" && req.method === "PUT") {
      let content = "";
      try {
        for await (const chunk of req) {
          content += chunk;
          if (content.length > 1024) return end(413);
        }
      } catch {
        return;
      }
      record.saved = content;
      return end(200, content);
    }
    if (path === "/logout" && req.method === "POST") {
      record.exits++;
      return end(204);
    }
    if (path === "/read" && req.method === "GET")
      return end(200, "已同步 12 条记录");
    end(405);
  });
}
export default {
  name: "local-demo",
  configureServer: fixtures,
  configurePreviewServer: fixtures,
};
