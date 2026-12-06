import { getOrder, json, requireConfig, validateRequest } from "../_shared/checkout.ts";

Deno.serve(async (req) => {
  try {
    const early = validateRequest(req); if (early) return early;
    const { orderToken } = await req.json();
    const order = await getOrder(String(orderToken || ""));
    if (order.status !== "paid") return json(req, { error: "O pagamento ainda não foi confirmado." }, 403);
    const base = Deno.env.get("SUPABASE_URL")!;
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const bucket = Deno.env.get("STREAM_CAPTURE_STORAGE_BUCKET")!;
    const path = Deno.env.get("STREAM_CAPTURE_OBJECT_PATH") || "Stream_Capture_FULL.zip";
    const response = await fetch(`${base}/storage/v1/object/sign/${encodeURIComponent(bucket)}/${path.split("/").map(encodeURIComponent).join("/")}`, {
      method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ expiresIn: 300 }),
    });
    const payload = await response.json();
    if (!response.ok || !payload.signedURL) throw new Error("Arquivo de instalação ainda não está configurado no armazenamento privado.");
    const downloadUrl = payload.signedURL.startsWith("http") ? payload.signedURL : `${base}/storage/v1${payload.signedURL}`;
    return json(req, { downloadUrl, expiresInSeconds: 300 });
  } catch (error) { return json(req, { error: error instanceof Error ? error.message : "Erro ao liberar download." }, 400); }
});
