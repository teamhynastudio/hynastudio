"use strict";
// Local dev server for the Hyna Office portal. No dependencies.
// Put this file in the office/ folder, then run:  node dev-server.js
// Open: http://localhost:5500/office/
// It serves the REPO ROOT (so /office/hyna_security.js resolves) and
// repeats the rewrites from vercel.json (/office/admin, /office/employee ...).

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");          // repo root (parent of office/)
const PORT = Number(process.env.PORT) || 5500;

const REWRITES = {
  "/office": "/office/index.html",
  "/office/dashboard": "/office/employee.html",
  "/office/employee": "/office/employee.html",
  "/office/admin": "/office/admin.html",
  "/hynabiz": "/hynabiz.html"
};

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8"
};

http.createServer((req, res) => {
  let rawPath;
  try {
    rawPath = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch (e) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    return res.end("Bad request");
  }
  let urlPath = rawPath.replace(/\/+$/, "") || "/";
  if (REWRITES[urlPath]) urlPath = REWRITES[urlPath];

  let file = path.resolve(ROOT, "." + urlPath);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }
  if (!fs.existsSync(file) && fs.existsSync(file + ".html")) file += ".html"; // cleanUrls
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");

  fs.readFile(file, (err, data) => {
    if (err) {
      console.log("404", req.url);
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not found: " + req.url);
    }
    res.writeHead(200, {
      "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log("Hyna Office dev server running");
  console.log("  Login page: http://localhost:" + PORT + "/office/");
});
