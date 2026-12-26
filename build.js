// Vercel runs this. It puts the page and the converter's address in dist/. The password and the
// converter's key stay on Vercel: api/open.js uses them.
const fs = require("fs");
const {clean} = require("./settings");
const url = clean(process.env.CONVERTER_URL);

const missing = [!url && "CONVERTER_URL", !clean(process.env.CONVERTER_KEY || process.env.AI2COREL_KEY) && "AI2COREL_KEY",
  !clean(process.env.SITE_PASSWORD) && "SITE_PASSWORD"].filter(Boolean);
if (missing.length) {
  console.error("Missing in Vercel: " + missing.join(" and "));
  console.error("Add it in Settings > Environment Variables, tick the Production box, then redeploy.");
  process.exit(1);
}
if (!/^https:\/\//.test(url)) {
  console.error("CONVERTER_URL must start with https:// but it is: " + url);
  process.exit(1);
}
const ids = [...fs.readFileSync("index.html", "utf8").matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const twice = ids.filter((id, n) => ids.indexOf(id) !== n);
if (twice.length) {        // a click on one would also work the other
  console.error("index.html uses the same id twice: " + twice.join(", "));
  process.exit(1);
}
fs.mkdirSync("dist", {recursive: true});
fs.copyFileSync("index.html", "dist/index.html");
fs.writeFileSync("dist/config.js", `window.CONVERTER_URL = ${JSON.stringify(url)};\nwindow.CONVERTER_LOCKED = true;\n`);
console.log("The website is in dist/. Converter: " + url);
