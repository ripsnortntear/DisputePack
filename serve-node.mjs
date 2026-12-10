// Portable Node.js production server for DisputePack (disputepack.org).
// Serves static assets from dist/client and delegates SSR + server functions to dist/server/server.js.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import handler from "./dist/server/server.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIR = path.resolve(__dirname, "dist", "client");
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "127.0.0.1";
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB cap for server function JSON payloads

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const server = createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

    // Serve static client files first
    if (req.method === "GET" || req.method === "HEAD") {
      let decodedPathname;
      try {
        decodedPathname = decodeURIComponent(reqUrl.pathname);
      } catch {
        res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Bad Request");
        return;
      }
      const filePath = path.resolve(CLIENT_DIR, `.${decodedPathname}`);
      if (filePath.startsWith(CLIENT_DIR + path.sep) && decodedPathname !== "/") {
        try {
          const info = await stat(filePath);
          if (info.isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            res.writeHead(200, {
              "Content-Type": MIME[ext] || "application/octet-stream",
              "Content-Length": info.size,
              "Cache-Control": decodedPathname.startsWith("/assets/")
                ? "public, max-age=31536000, immutable"
                : "public, max-age=3600",
            });
            if (req.method === "HEAD") {
              res.end();
              return;
            }
            const stream = createReadStream(filePath);
            stream.on("error", (streamErr) => {
              console.error("Static stream error:", streamErr);
              if (!res.headersSent) {
                res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
              }
              res.end();
            });
            stream.pipe(res);
            return;
          }
        } catch {
          // Fall through to SSR handler
        }
      }
    }

    // Build Web Fetch Request for TanStack Start handler
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v === undefined) continue;
      if (Array.isArray(v)) {
        for (const item of v) headers.append(k, item);
      } else {
        headers.set(k, v);
      }
    }

    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    const body = hasBody
      ? await new Promise((resolve, reject) => {
          const chunks = [];
          let totalBytes = 0;
          req.on("data", (c) => {
            totalBytes += c.length;
            if (totalBytes > MAX_BODY_BYTES) {
              req.destroy();
              reject(Object.assign(new Error("Payload Too Large"), { statusCode: 413 }));
              return;
            }
            chunks.push(c);
          });
          req.on("end", () => resolve(Buffer.concat(chunks)));
          req.on("error", reject);
        })
      : undefined;

    const webReq = new Request(reqUrl.toString(), {
      method: req.method,
      headers,
      body,
    });

    const webRes = await handler.fetch(webReq);
    const outHeaders = {};
    webRes.headers.forEach((value, key) => {
      if (key.toLowerCase() !== "set-cookie") {
        outHeaders[key] = value;
      }
    });
    const setCookies = typeof webRes.headers.getSetCookie === "function"
      ? webRes.headers.getSetCookie()
      : [];
    if (setCookies.length > 0) {
      outHeaders["set-cookie"] = setCookies;
    }
    res.writeHead(webRes.status, outHeaders);
    if (webRes.body) {
      const buf = Buffer.from(await webRes.arrayBuffer());
      res.end(buf);
    } else {
      res.end();
    }
  } catch (err) {
    if (err && err.statusCode === 413) {
      res.writeHead(413, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Payload Too Large");
      return;
    }
    console.error("Server error:", err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    }
    res.end("Internal Server Error");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`DisputePack serving on http://${HOST}:${PORT}`);
});
