// Vercel runs this. It writes the converter's address and key, set in Vercel, into the page's config.js.
const fs = require("fs");
const url = process.env.CONVERTER_URL, key = process.env.CONVERTER_KEY;
if (!url || !key) {
  console.error("Set CONVERTER_URL and CONVERTER_KEY in Vercel: Settings > Environment Variables.");
  process.exit(1);
}
if (!/^https:\/\//.test(url)) {
  console.error("CONVERTER_URL must start with https://");
  process.exit(1);
}
fs.mkdirSync("dist", {recursive: true});
fs.copyFileSync("index.html", "dist/index.html");
fs.writeFileSync("dist/config.js",
  `window.CONVERTER_URL = ${JSON.stringify(url)};\nwindow.CONVERTER_KEY = ${JSON.stringify(key)};\n`);
console.log("The website is in dist/");
