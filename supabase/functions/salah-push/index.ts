// Sends the prayer reminders that are due. Called every minute by the database (migration 0007),
// which proves itself with a secret that only the database and this function know.
import webpush from "npm:web-push@3.6.7";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SITE = "https://land-of-islam.vercel.app";

async function rpc(name: string, args: unknown = {}) {
  const r = await fetch(`${URL_}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error(`${name}: ${r.status} ${await r.text()}`);
  return r.status === 204 ? null : r.json();
}

type Device = { id: string; endpoint: string; p256dh: string; auth: string; lang: string; who: string | null; entry: [number, string, string, string] };

// Returns the answer of the push service: 201 = sent, 404 or 410 = the visitor turned it off.
async function send(d: Device, vapid: { publicKey: string; privateKey: string }): Promise<number> {
  const [, k, n, day] = d.entry;
  const q = webpush.generateRequestDetails(
    { endpoint: d.endpoint, keys: { p256dh: d.p256dh, auth: d.auth } },
    JSON.stringify({ k, n, d: day, l: d.lang, p: d.who || undefined }),
    { vapidDetails: { subject: SITE, ...vapid }, TTL: 1800, urgency: "high", contentEncoding: "aes128gcm" },
  );
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(q.endpoint, { method: "POST", headers: q.headers as Record<string, string>, body: q.body as BodyInit, redirect: "error", signal: AbortSignal.timeout(10000) });
      await r.body?.cancel();
      if (r.status < 500 || i) return r.status;
    } catch (e) {
      if (i) { console.error("push failed", String(e)); return 0; }
    }
  }
}

Deno.serve(async (req) => {
  let [c] = await rpc("loi_push_config");
  if (req.headers.get("x-job-secret") !== c.job_secret) return new Response("Forbidden", { status: 403 });
  if (!c.public_key) {
    const k = webpush.generateVAPIDKeys();
    await rpc("loi_push_set_keys", { p_public: k.publicKey, p_private: k.privateKey });
    [c] = await rpc("loi_push_config");
  }
  const vapid = { publicKey: c.public_key, privateKey: c.private_key }, seen: Record<number, number> = {}, stop = Date.now() + 100000;
  while (Date.now() < stop) {
    const batch: Device[] = await rpc("loi_push_take", { p_max: 200 });
    if (!batch.length) break;
    const status = await Promise.all(batch.map((d) => send(d, vapid)));
    status.forEach((s) => seen[s] = (seen[s] || 0) + 1);
    const gone = batch.filter((_, i) => status[i] === 404 || status[i] === 410).map((d) => d.id);
    if (gone.length) await rpc("loi_push_gone", { p_ids: gone });
  }
  console.log("sent", JSON.stringify(seen));
  return Response.json(seen);
});
