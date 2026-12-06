import { base58, db, json, randomHex, requireConfig, sha256, validateRequest } from "../_shared/checkout.ts";

Deno.serve(async (req) => {
  try {
    const early = validateRequest(req); if (early) return early;
    const body = await req.json();
    if (body.productId !== "stream-capture" || !["SOL", "USDC"].includes(body.currency)) return json(req, { error: "Produto ou moeda inválidos." }, 400);
    const receiver = Deno.env.get("SOLANA_RECEIVER_WALLET")!;
    let amount: number;
    if (body.currency === "USDC") amount = 5;
    else {
      const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd");
      if (!response.ok) throw new Error("Não foi possível obter a cotação SOL. Tente USDC.");
      const quote = await response.json();
      const price = Number(quote?.solana?.usd);
      if (!Number.isFinite(price) || price <= 0) throw new Error("Cotação SOL inválida.");
      amount = Math.ceil((5 / price) * 1e4) / 1e4;
    }
    const orderToken = randomHex(32);
    const reference = base58(crypto.getRandomValues(new Uint8Array(32)));
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    const rows = await db("stream_capture_orders", { method: "POST", body: JSON.stringify({ token_hash: await sha256(orderToken), reference, currency: body.currency, expected_amount: amount, status: "pending", expires_at: expiresAt }) });
    if (!rows?.length) throw new Error("Não foi possível registrar a cobrança.");
    const params = new URLSearchParams({ amount: String(amount), reference, label: "Stream Capture", message: "Licença de uso · US$ 5" });
    if (body.currency === "USDC") params.set("spl-token", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
    return json(req, { orderToken, reference, currency: body.currency, amount: amount.toFixed(body.currency === "SOL" ? 4 : 2), expiresAt, solanaPayUri: `solana:${receiver}?${params.toString()}` }, 201);
  } catch (error) { return json(req, { error: error instanceof Error ? error.message : "Erro ao criar cobrança." }, 400); }
});
