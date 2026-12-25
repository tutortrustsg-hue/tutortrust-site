// GET /api/pack-health → which Power Pack settings are in place (never their values), and whether PACK_KEY
// really unlocks the packs. For checking the setup after adding environment variables.
import { decryptPack, provider, env, json } from "../lib/packs.mjs";
export const config = { path: "/api/pack-health" };
export default async () => {
  let packKey = false, packProblem = "";
  try { packKey = decryptPack("fractions").subarray(0, 5).toString() === "%PDF-"; }
  catch (e) { packProblem = /PACK_KEY|file missing/.test(e.message) ? e.message.replace(/:.*$/, "") : "PACK_KEY does not unlock the packs (wrong key)"; }
  return json({ payments: provider() || "none", stripe: !!env("STRIPE_SECRET_KEY"), stripeWebhook: !!env("STRIPE_WEBHOOK_SECRET"),
    hitpay: !!env("HITPAY_API_KEY"), hitpayWebhook: !!env("HITPAY_WEBHOOK_SALT"), hitpaySandbox: env("HITPAY_SANDBOX") === "1",
    email: !!env("RESEND_API_KEY"), packKey, ...(packProblem ? { packProblem } : {}) });
};
