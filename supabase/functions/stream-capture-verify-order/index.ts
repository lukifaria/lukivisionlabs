import { db, findPayment, getOrder, json, licenseCode, validateRequest } from "../_shared/checkout.ts";

Deno.serve(async (req) => {
  try {
    const early = validateRequest(req); if (early) return early;
    const { orderToken } = await req.json();
    const order = await getOrder(String(orderToken || ""));
    if (order.status === "paid") return json(req, { paid: true, licenseCode: await licenseCode(order.id, order.reference) });
    // The invoice link expires for quoting, but a transfer sent before expiry can finalize later.
    // Continue checking its unique on-chain reference so a valid late finalization is not lost.
    const signature = await findPayment(order);
    if (!signature) return json(req, { paid: false });
    await db(`stream_capture_orders?id=eq.${order.id}&status=eq.pending`, { method: "PATCH", body: JSON.stringify({ status: "paid", signature, paid_at: new Date().toISOString() }) });
    const verified = await getOrder(String(orderToken));
    if (verified.status !== "paid") throw new Error("A transação foi localizada, mas a confirmação ainda está sendo gravada. Tente novamente.");
    return json(req, { paid: true, licenseCode: await licenseCode(verified.id, verified.reference) });
  } catch (error) { return json(req, { error: error instanceof Error ? error.message : "Erro ao verificar pagamento." }, 400); }
});
