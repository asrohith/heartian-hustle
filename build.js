// Builds the site: reads keys from .env (local) or environment variables (Render),
// writes dist/index.html and dist/firebase-config.js
const fs = require("fs");
const path = require("path");

const envFile = path.join(__dirname, ".env");
if (fs.existsSync(envFile)) {
  fs.readFileSync(envFile, "utf8").split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  });
}

const need = ["FB_API_KEY", "FB_AUTH_DOMAIN", "FB_PROJECT_ID", "FB_APP_ID", "ADMIN_DOMAIN"];
const missing = need.filter((k) => !process.env[k]);
if (missing.length) {
  console.error("Missing environment variables: " + missing.join(", "));
  process.exit(1);
}

const e = process.env;
const config =
  "const FIREBASE_CONFIG=" +
  JSON.stringify({ apiKey: e.FB_API_KEY, authDomain: e.FB_AUTH_DOMAIN, projectId: e.FB_PROJECT_ID, appId: e.FB_APP_ID }) +
  ";\nconst ADMIN_DOMAIN=" + JSON.stringify(e.ADMIN_DOMAIN) + ";\n";

fs.rmSync(path.join(__dirname, "dist"), { recursive: true, force: true });
fs.mkdirSync(path.join(__dirname, "dist"));
fs.copyFileSync(path.join(__dirname, "src", "aquilae.html"), path.join(__dirname, "dist", "index.html"));
fs.writeFileSync(path.join(__dirname, "dist", "firebase-config.js"), config);
console.log("Built dist/ successfully");
