"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const OFFICE_DIR = path.resolve(__dirname, "..");
const jsFiles = [
  "hyna_security.js",
  "hyna_supabase.js",
  "hyna-ide-extension/extension.js",
  "add_delete_project.js",
  "remove_hardcoded_employees.js",
  "restore_version1_dashboard.js"
];
const htmlFiles = ["index.html", "employee.html", "admin.html", "admin-portal.html"];

let errors = 0;

for (const rel of jsFiles) {
  const full = path.join(OFFICE_DIR, rel);
  if (!fs.existsSync(full)) {
    console.warn(`[LINT SKIP] ${rel} (not present on disk)`);
    continue;
  }
  const code = fs.readFileSync(full, "utf8");
  try {
    new vm.Script(code, { filename: rel });
  } catch (err) {
    console.error(`[LINT FAIL] ${rel}: ${err.message}`);
    errors++;
  }
  if (/\/Users\/mac\/|C:\\\\Users\\\\/i.test(code)) {
    console.error(`[LINT FAIL] ${rel}: contains hardcoded local filesystem path`);
    errors++;
  }
}

for (const rel of htmlFiles) {
  const full = path.join(OFFICE_DIR, rel);
  const html = fs.readFileSync(full, "utf8");
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
  scripts.forEach((m, idx) => {
    const code = m[1].trim();
    if (!code) return;
    try {
      new vm.Script(code, { filename: `${rel}#script${idx}` });
    } catch (err) {
      console.error(`[LINT FAIL] ${rel}#script${idx}: ${err.message}`);
      errors++;
    }
  });
  if (!/Content-Security-Policy/i.test(html)) {
    console.error(`[LINT FAIL] ${rel}: missing Content-Security-Policy meta tag`);
    errors++;
  }
}

if (errors > 0) {
  process.exit(1);
}
console.log(`Lint passed: ${jsFiles.length} JS files and ${htmlFiles.length} HTML portals verified.`);
