// Forgive easy paste mistakes in Vercel: spaces around a value, or the whole "AI2COREL_KEY=..." line.
exports.clean = value => (value || "").trim().replace(/^[A-Z0-9_]+=/, "").trim();
