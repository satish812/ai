// The password check. It runs on Vercel, not in the browser, so the converter's key is only
// given to someone who knows the password.
const {createHash, timingSafeEqual} = require("crypto");
const {clean} = require("../settings");

const TRIES = 8, MINUTES = 15;
const wrong = new Map();        // address -> times of wrong tries. Each running copy keeps its own.

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({detail: "Send the password with POST."});
  const password = clean(process.env.SITE_PASSWORD);
  const key = clean(process.env.CONVERTER_KEY || process.env.AI2COREL_KEY);
  if (!password || !key) return res.status(503).json({detail: "The website is not set up yet. Tell the person who runs it."});

  const now = Date.now(), who = req.headers["x-real-ip"] || "unknown";
  for (const [address, times] of wrong) if (now - times.at(-1) > MINUTES * 60000) wrong.delete(address);
  const tries = wrong.get(who) || [];
  if (tries.length >= TRIES) return res.status(429).json({detail: `Too many wrong passwords. Try again in ${MINUTES} minutes.`});

  let sent;
  try { sent = req.body?.password; } catch {}       // the body was not JSON
  if (typeof sent === "string" && same(sent.trim(), password)) {
    wrong.delete(who);
    return res.status(200).json({key});
  }
  wrong.set(who, [...tries, now]);
  await new Promise(done => setTimeout(done, 1000));        // makes guessing slow
  return res.status(401).json({detail: "That password is not right. Try again."});
};

function same(a, b) {
  const hash = text => createHash("sha256").update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
}
