// Vercel runs this. It writes the converter's address and key, set in Vercel, into the page's config.js.
const fs = require("fs");

// Forgive easy paste mistakes: spaces around the value, or the whole "AI2COREL_KEY=..." line.
const clean = (value) => (value || "").trim().replace(/^[A-Z0-9_]+=/, "").trim();
const url = clean(process.env.CONVERTER_URL);
const key = clean(process.env.CONVERTER_KEY || process.env.AI2COREL_KEY); // either name works

const missing = [!url && "CONVERTER_URL", !key && "CONVERTER_KEY"].filter(Boolean);
if (missing.length) {
  console.error("Missing in Vercel: " + missing.join(" and "));
  console.error("Add it in Settings > Environment Variables, tick the Production box, then redeploy.");
  process.exit(1);
}
if (!/^https:\/\//.test(url)) {
  console.error("CONVERTER_URL must start with https:// but it is: " + url);
  process.exit(1);
}
fs.mkdirSync("dist", {recursive: true});
fs.copyFileSync("index.html", "dist/index.html");
fs.writeFileSync("dist/config.js",
  `window.CONVERTER_URL = ${JSON.stringify(url)};\nwindow.CONVERTER_KEY = ${JSON.stringify(key)};\n`);
console.log("The website is in dist/. Converter: " + url);
