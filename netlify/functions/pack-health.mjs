// GET /api/pack-health → which Power Pack settings are in place (never their values), and whether PACK_KEY
// really unlocks the packs. For checking the setup after adding environment variables.
import { decryptPack, provider, env, json } from "../lib/packs.mjs";
export const config = { path: "/api/pack-health" };
/* describes a wrong PACK_KEY without revealing it: its length and what kind of value it looks like */
const hint = v => ({ length: (v || "").length, endsWithEquals: /=\s*$/.test(v || ""), hasSpaces: /\s/.test(v || ""),
  looksLike: /^re_/.test(v || "") ? "a Resend key" : /^(sk|rk|pk)_/.test(v || "") ? "a Stripe key" : /PACK_KEY/.test(v || "") ? "the variable name" : /Netlify environment variable/.test(v || "") ? "the whole file" : "unknown" });
export default async () => {
  let packKey = false, packProblem = "";
  try { packKey = (await decryptPack("fractions")).subarray(0, 5).toString() === "%PDF-"; }
  catch (e) { packProblem = /PACK_KEY|file missing/.test(e.message) ? e.message.replace(/:.*$/, "") : "PACK_KEY does not unlock the packs (wrong key)"; }
  let newPacks = false;   // Science and English packs are fetched from /pk/ and must decrypt too
  if (packKey) try { newPacks = (await decryptPack("sci_light")).subarray(0, 5).toString() === "%PDF-" && (await decryptPack("eng_comp")).subarray(0, 5).toString() === "%PDF-" && (await decryptPack("chi_readopen")).subarray(0, 5).toString() === "%PDF-"; } catch (e) { packProblem = "science/english pack: " + e.message.slice(0, 60); }
  return json({ newPacks, payments: provider() || "none", stripe: !!env("STRIPE_SECRET_KEY"), stripeWebhook: !!env("STRIPE_WEBHOOK_SECRET"),
    hitpay: !!env("HITPAY_API_KEY"), hitpayWebhook: !!env("HITPAY_WEBHOOK_SALT"), hitpaySandbox: env("HITPAY_SANDBOX") === "1",
    email: !!env("RESEND_API_KEY"), emailKeyLooksRight: /^re_[A-Za-z0-9_]{20,}$/.test(env("RESEND_API_KEY").trim()), packKey, ...(packProblem ? { packProblem, packKeyHint: hint(env("PACK_KEY")) } : {}) });
};
