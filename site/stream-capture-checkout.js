(() => {
  "use strict";
  const config = window.STREAM_CAPTURE_CHECKOUT_CONFIG || {};
  const rootId = "sc-checkout-root";
  const stateKey = "streamCapturePendingOrderV1";
  const storage = window.localStorage;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function status(message, type = "info") {
    const node = document.querySelector("#sc-checkout-root [data-status]");
    if (node) { node.className = `sc-checkout-status ${type}`; node.textContent = message; }
  }

  function render() {
    const root = document.getElementById(rootId);
    if (!root) return;
    if (!config.enabled || !config.apiBase) {
      root.innerHTML = '<div class="warning-panel"><strong>Compra direta em preparação.</strong> O download só será liberado quando o endereço de pagamento, a carteira recebedora e a verificação do servidor estiverem configurados.</div><p class="store-note">Preço definido: US$ 5, pagamento único. Rede planejada: Solana (SOL ou USDC). Esta página não recebe nem confirma pagamentos ainda.</p>';
      return;
    }
    root.innerHTML = `<label class="sc-label" for="sc-currency">Pagar com</label><select id="sc-currency" class="sc-select"><option value="USDC">USDC (US$ 5,00)</option><option value="SOL">SOL (cotação no momento do pedido)</option></select><button class="btn btn-primary" type="button" data-create-order>Gerar pagamento seguro</button><div data-status class="sc-checkout-status" role="status" aria-live="polite">O pagamento é verificado na rede antes de liberar o download.</div><div data-invoice></div>`;
    root.querySelector("[data-create-order]").addEventListener("click", createOrder);
    restorePendingOrder();
  }

  async function api(action, body) {
    const base = String(config.apiBase || "").replace(/\/+$/, "");
    const response = await fetch(`${base}/functions/v1/stream-capture-${action}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {})
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `Servidor respondeu HTTP ${response.status}.`);
    return payload;
  }

  async function createOrder() {
    const button = document.querySelector("[data-create-order]");
    if (button) button.disabled = true;
    try {
      status("Criando cobrança…");
      const currency = document.getElementById("sc-currency")?.value || "USDC";
      const order = await api("create-order", { productId: config.productId || "stream-capture", currency });
      storage.setItem(stateKey, JSON.stringify({ token: order.orderToken, reference: order.reference, uri: order.solanaPayUri, currency: order.currency, amount: order.amount, expiresAt: order.expiresAt }));
      showInvoice(order);
    } catch (error) { status(error.message || "Não foi possível criar o pagamento.", "error"); }
    finally { if (button) button.disabled = false; }
  }

  function showInvoice(order) {
    const area = document.querySelector("#sc-checkout-root [data-invoice]");
    if (!area) return;
    const uri = String(order.solanaPayUri || "");
    area.innerHTML = `<div class="sc-invoice"><p>Envie <strong>${escapeHtml(order.amount)} ${escapeHtml(order.currency)}</strong> pela rede Solana para o endereço indicado pela carteira compatível.</p><p class="sc-reference">Referência da cobrança: <code>${escapeHtml(order.reference)}</code></p><a class="btn btn-ghost btn-small" href="${escapeHtml(uri)}">Abrir carteira Solana</a><button class="btn btn-ghost btn-small" type="button" data-copy>Copiar link de pagamento</button><p class="store-note">Válido até ${escapeHtml(new Date(order.expiresAt).toLocaleString())}. Envie exatamente o valor exibido. A liberação ocorre após confirmação final na rede.</p><button class="btn btn-primary" type="button" data-verify>Já paguei — verificar</button></div>`;
    area.querySelector("[data-copy]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(uri); status("Link copiado.", "success"); }
      catch (_) { status("Não consegui copiar automaticamente; use o link da carteira.", "error"); }
    });
    area.querySelector("[data-verify]").addEventListener("click", () => verifyOrder(order.orderToken));
    status("Cobrança criada. Conclua o pagamento e depois escolha “Já paguei — verificar”.");
  }

  async function verifyOrder(token) {
    const button = document.querySelector("[data-verify]");
    if (button) button.disabled = true;
    try {
      status("Consultando a confirmação na rede Solana…");
      const result = await api("verify-order", { orderToken: token });
      if (!result.paid) { status("Ainda não há pagamento final confirmado para esta cobrança. Aguarde e tente novamente."); return; }
      storage.setItem(stateKey, JSON.stringify({ token, paid: true, license: result.licenseCode }));
      await showPaid(token, result.licenseCode);
      status("Pagamento confirmado. Download liberado.", "success");
    } catch (error) { status(error.message || "Falha na verificação.", "error"); }
    finally { if (button) button.disabled = false; }
  }

  async function restorePendingOrder() {
    try {
      const saved = JSON.parse(storage.getItem(stateKey) || "null");
      if (!saved || !saved.token) return;
      if (saved.paid && saved.license) { await showPaid(saved.token, saved.license); return; }
      const order = { ...saved, orderToken: saved.token };
      showInvoice(order);
    } catch (_) { storage.removeItem(stateKey); }
  }

  async function showPaid(token, license) {
    const area = document.querySelector("#sc-checkout-root [data-invoice]");
    if (!area) return;
    let downloadLink = "";
    try { const result = await api("download", { orderToken: token }); downloadLink = result.downloadUrl; }
    catch (_) {}
    area.innerHTML = `<div class="good-panel"><strong>Pagamento confirmado.</strong><p>Código de comprovante: <code>${escapeHtml(license)}</code></p>${downloadLink ? `<a class="btn btn-primary btn-small" href="${escapeHtml(downloadLink)}">Baixar pacote Stream Capture</a>` : '<button class="btn btn-primary btn-small" type="button" data-retry-download>Tentar gerar novo link de download</button>'}<p class="store-note">Guarde este código e o pacote. Links de download expiram; volte a esta página neste navegador para gerar outro.</p></div>`;
    area.querySelector("[data-retry-download]")?.addEventListener("click", async () => {
      try { const result = await api("download", { orderToken: token }); await showPaid(token, license); status("Novo link liberado.", "success"); }
      catch (error) { status(error.message || "Não consegui emitir o link.", "error"); }
    });
  }

  window.StreamCaptureCheckout = { mount: render };
})();
