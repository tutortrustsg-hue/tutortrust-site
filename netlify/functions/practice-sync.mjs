// Online Practice progress sync across devices: https://tutortrust.sg/api/practice-sync (POST only)
import { getStore } from "@netlify/blobs";
import { handleSync } from "../lib/practice-sync.mjs";
export const config = { path: "/api/practice-sync" };
export default async (req) => {
  const store = getStore({ name: "practice-sync", consistency: "strong" });
  return handleSync(req, { get: k => store.get(k, { type: "json" }), set: (k, v) => store.setJSON(k, v) });
};
