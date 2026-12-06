export const corsHeaders = (origin: string) => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});

export function json(req: Request, data: unknown, status = 200) {
  const origin = req.headers.get("origin") || "";
  const allowed = Deno.env.get("STREAM_CAPTURE_SITE_ORIGIN") || "";
  if (origin !== allowed) return new Response(JSON.stringify({ error: "Origem não autorizada." }), { status: 403, headers: { "Content-Type": "application/json" } });
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...corsHeaders(origin) } });
}

export function preflight(req: Request) {
  const origin = req.headers.get("origin") || "";
  const allowed = Deno.env.get("STREAM_CAPTURE_SITE_ORIGIN") || "";
  if (origin !== allowed) return new Response("Origem não autorizada.", { status: 403 });
  return new Response("ok", { headers: corsHeaders(origin) });
}

export function requireConfig() {
  const names = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "SOLANA_RPC_URL", "SOLANA_RECEIVER_WALLET", "STREAM_CAPTURE_SITE_ORIGIN", "LICENSE_HMAC_SECRET", "STREAM_CAPTURE_STORAGE_BUCKET"];
  const missing = names.filter((name) => !Deno.env.get(name));
  if (missing.length) throw new Error(`Checkout ainda não configurado no servidor: ${missing.join(", ")}`);
}

export function randomHex(bytes = 32) {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return [...values].map((value) => value.toString(16).padStart(2, "0")).join("");
}

const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
export function base58(input: Uint8Array) {
  let value = 0n;
  for (const byte of input) value = (value << 8n) | BigInt(byte);
  let out = "";
  while (value > 0n) { const mod = Number(value % 58n); out = alphabet[mod] + out; value /= 58n; }
  for (const byte of input) { if (byte !== 0) break; out = `1${out}`; }
  return out || "1";
}

export async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function licenseCode(orderId: string, reference: string) {
  const secret = Deno.env.get("LICENSE_HMAC_SECRET")!;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${orderId}:${reference}`)));
  const compact = [...signature.slice(0, 12)].map((byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `SC-${compact.match(/.{1,4}/g)!.join("-")}`;
}

export async function db(path: string, init: RequestInit = {}) {
  const url = Deno.env.get("SUPABASE_URL")!;
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`Banco recusou a operação (${response.status}): ${body.slice(0, 300)}`);
  return body ? JSON.parse(body) : null;
}

export async function rpc(method: string, params: unknown[]) {
  const response = await fetch(Deno.env.get("SOLANA_RPC_URL")!, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const payload = await response.json();
  if (!response.ok || payload.error) throw new Error(`RPC Solana: ${payload.error?.message || response.status}`);
  return payload.result;
}

export function amountMatches(tx: any, order: any, receiver: string) {
  if (!tx || tx.meta?.err) return false;
  const keys = tx.transaction?.message?.accountKeys || [];
  if (!keys.some((key: any) => (typeof key === "string" ? key : key.pubkey) === order.reference)) return false;
  if (order.currency === "SOL") {
    const targetLamports = BigInt(Math.ceil(Number(order.expected_amount) * 1e9));
    const instructions = [...(tx.transaction?.message?.instructions || []), ...(tx.meta?.innerInstructions || []).flatMap((item: any) => item.instructions || [])];
    return instructions.some((ix: any) => ix.program === "system" && ix.parsed?.type === "transfer" && ix.parsed?.info?.destination === receiver && BigInt(ix.parsed?.info?.lamports || 0) >= targetLamports);
  }
  const mint = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
  const balances = (rows: any[]) => (rows || []).filter((row) => row.mint === mint && row.owner === receiver).reduce((sum, row) => sum + BigInt(row.uiTokenAmount?.amount || "0"), 0n);
  const delta = balances(tx.meta?.postTokenBalances) - balances(tx.meta?.preTokenBalances);
  const units = BigInt(Math.ceil(Number(order.expected_amount) * 1e6));
  return delta >= units;
}

export async function findPayment(order: any) {
  const receiver = Deno.env.get("SOLANA_RECEIVER_WALLET")!;
  const signatures = await rpc("getSignaturesForAddress", [order.reference, { limit: 20, commitment: "finalized" }]);
  for (const item of signatures || []) {
    if (item.err) continue;
    const tx = await rpc("getTransaction", [item.signature, { commitment: "finalized", encoding: "jsonParsed", maxSupportedTransactionVersion: 0 }]);
    if (amountMatches(tx, order, receiver)) return item.signature as string;
  }
  return null;
}

export async function getOrder(orderToken: string) {
  if (!/^[a-f0-9]{64}$/i.test(orderToken)) throw new Error("Código de pedido inválido.");
  const hash = await sha256(orderToken);
  const rows = await db(`stream_capture_orders?token_hash=eq.${hash}&select=*`, { method: "GET" });
  if (!rows?.length) throw new Error("Pedido não encontrado.");
  return rows[0];
}

export function validateRequest(req: Request) {
  requireConfig();
  if (req.method === "OPTIONS") return preflight(req);
  if (req.method !== "POST") return json(req, { error: "Método não permitido." }, 405);
  const origin = req.headers.get("origin") || "";
  if (origin !== Deno.env.get("STREAM_CAPTURE_SITE_ORIGIN")) return new Response(JSON.stringify({ error: "Origem não autorizada." }), { status: 403 });
  return null;
}
