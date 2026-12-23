// Online Practice sync: lets a family keep the same progress on more than one device using an 8-character code.
// Stored data: child nicknames, coins, badges and topic scores (no email, phone or full names). Key: sync:{code}.
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
const CODE_RE = /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
const MAX_BYTES = 200_000;
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
export function newCode(rand = Math.random) { let s = ""; for (let i = 0; i < 8; i++) s += ALPHA[Math.floor(rand() * ALPHA.length)]; return s.slice(0, 4) + "-" + s.slice(4); }
function validData(d) {
  if (!d || typeof d !== "object" || d.v !== 2 || !d.kids || typeof d.kids !== "object") return false;
  const ids = Object.keys(d.kids); if (ids.length < 1 || ids.length > 8) return false;
  return ids.every(id => /^k\d{1,15}$/.test(id) && d.kids[id] && typeof d.kids[id].name === "string" && d.kids[id].name.length <= 20);
}
export async function handleSync(req, store) {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return json({ error: "too_large" }, 413);
  let body; try { body = JSON.parse(raw); } catch { return json({ error: "bad_json" }, 400); }
  const { action, code, data } = body || {};
  if (action === "create") {
    if (!validData(data)) return json({ error: "bad_data" }, 400);
    for (let t = 0; t < 5; t++) { const c = newCode(); if (!(await store.get("sync:" + c))) { await store.set("sync:" + c, { data, updated: Date.now() }); return json({ code: c }); } }
    return json({ error: "busy" }, 503);
  }
  if (!CODE_RE.test(String(code || ""))) return json({ error: "bad_code" }, 400);
  const key = "sync:" + code, cur = await store.get(key);
  if (action === "get") return cur ? json({ data: cur.data, updated: cur.updated }) : json({ error: "not_found" }, 404);
  if (action === "put") {
    if (!cur) return json({ error: "not_found" }, 404);
    if (!validData(data)) return json({ error: "bad_data" }, 400);
    await store.set(key, { data, updated: Date.now() }); return json({ ok: true });
  }
  return json({ error: "bad_action" }, 400);
}
