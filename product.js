document.addEventListener('DOMContentLoaded',()=>{
 const id=new URLSearchParams(location.search).get('id'); const p=PRODUCTS[id]; const root=document.getElementById('product-content');
 if(!p){root.innerHTML='<section class="legal-content"><h1>Produto não encontrado</h1><p>Volte ao catálogo para escolher uma extensão.</p><a class="btn btn-primary" href="index.html#extensoes">Ver catálogo</a></section>';return;}
 document.title=`${p.name} — LukiVision Labs`;
 const urls=storeSearchUrls(p);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tabDefs=[['overview','Visão geral'],['guide','Como usar'],['permissions','Permissões'],['privacy','Privacidade'],['help','Solução de problemas'],['faq','Perguntas frequentes']]; if(p.checkout)tabDefs.push(['purchase','Comprar acesso']);else tabDefs.push(['stores','Lojas']);
 const permissionHtml=p.permissions.map(([name,desc])=>`<li><strong>${esc(name)}</strong><span>${esc(desc)}</span></li>`).join('');
 const features=(p.what||'').split('. ').filter(Boolean).map(x=>`<li>${esc(x.replace(/[.]$/,''))}</li>`).join('');
 const risk=p.storeRisk?`<div class="warning-panel"><strong>Nota de publicação:</strong> ${esc(p.storeRisk)}</div>`:'';
 const faqItems=p.faq||[
  ["Como instalar?", "Use os botões das lojas oficiais e instale a versão correspondente ao seu navegador."],
  ["A extensão funciona em todos os sites?", "A compatibilidade depende da estrutura da página, das APIs disponíveis e das permissões concedidas."],
  ["Como pedir ajuda?", "Consulte a Central de Suporte e informe a versão da extensão, o navegador e os passos para reproduzir o problema."]
 ];
 const faqHtml=faqItems.map(([q,a])=>`<div class="faq"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('');
 const donationHtml=p.donation?`<div class="donation-site"><span>Apoie o desenvolvimento independente</span><div><a class="btn btn-ghost btn-small" href="https://link.mercadopago.com.br/lukifaria" target="_blank" rel="noopener noreferrer">Doar via Mercado Pago ↗</a><a class="btn btn-ghost btn-small" href="https://donate.stripe.com/8x228qfNYaaK0l7bMSgIo00" target="_blank" rel="noopener noreferrer">Doar via Stripe ↗</a></div></div>`:'';
 root.innerHTML=`<section class="product-hero"><div><div class="eyebrow">${esc(p.category)} · LukiVision Labs</div><h1>${esc(p.name)}</h1><div class="status-line">Versão de referência ${esc(p.versionLabel||p.version)}</div><p class="product-summary">${esc(p.summary)}</p>${p.checkout?`<div class="store-actions"><a class="btn btn-primary" href="#panel-purchase">Comprar acesso permanente · US$ 5 ↘</a></div><p class="store-note">Pagamento único em SOL ou USDC na rede Solana. Uma ativação simultânea por PC.</p>`:`<div class="store-actions"><a class="btn btn-primary" href="${urls.chrome}" target="_blank" rel="noopener noreferrer">Chrome Web Store ↗</a><a class="btn btn-ghost" href="${urls.firefox}" target="_blank" rel="noopener noreferrer">Firefox Add-ons ↗</a></div><p class="store-note">Os botões abrem a busca oficial da loja. Se o produto ainda não aparecer, a listagem ainda não foi publicada ou aprovada.</p>`}${donationHtml}</div><img src="${esc(p.image)}" alt="Imagem de ${esc(p.name)}"></section><div class="tabs" role="tablist" aria-label="Seções do produto">${tabDefs.map(([key,label],i)=>`<button class="tab" role="tab" id="tab-${key}" aria-controls="panel-${key}" aria-selected="${i===0?'true':'false'}" data-tab="${key}">${label}</button>`).join('')}</div>
<section class="tab-panel" role="tabpanel" id="panel-overview" aria-labelledby="tab-overview"><div class="content-grid"><article class="content-panel"><h2>O que a extensão faz</h2><p>${esc(p.what)}</p><h2 style="margin-top:25px">Recursos principais</h2><ul class="feature-list">${features}</ul></article><aside class="side-panel"><h2>Compatibilidade</h2><p>Há pacotes de extensão separados para Chrome e Firefox. A compatibilidade de cada recurso depende das APIs disponíveis em cada navegador.</p><h2 style="margin-top:22px">Limitações conhecidas</h2><ul class="feature-list">${p.limits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${risk}</aside></div></section>
<section class="tab-panel" role="tabpanel" id="panel-guide" aria-labelledby="tab-guide" hidden><div class="content-grid"><article class="content-panel"><h2>Guia passo a passo</h2><ol class="steps">${p.use.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></article><aside class="side-panel"><h2>Antes de começar</h2><p>Instale pela loja oficial, fixe o ícone na barra do navegador e leia as permissões antes de ativar o recurso. Se a extensão solicitar acesso a um site, conceda somente quando estiver usando a função correspondente.</p><h2 style="margin-top:20px">Atualização</h2><p>Atualizações distribuídas pela loja preservam o ID e os dados locais quando a publicação mantém a mesma identidade de extensão.</p></aside></div></section>
<section class="tab-panel" role="tabpanel" id="panel-permissions" aria-labelledby="tab-permissions" hidden><div class="content-grid"><article class="content-panel"><h2>Permissões explicadas</h2><ul class="permission-list">${permissionHtml}</ul></article><aside class="side-panel"><h2>Por que pedimos permissões?</h2><p>As permissões listadas correspondem às funções descritas nesta página. Algumas extensões solicitam acesso a sites apenas quando você inicia uma ação; outras precisam observar recursos de mídia ou elementos da página para executar sua função principal.</p><p>Não conceda permissões se não pretende usar o recurso correspondente.</p></aside></div></section>
<section class="tab-panel" role="tabpanel" id="panel-privacy" aria-labelledby="tab-privacy" hidden><div class="content-grid"><article class="content-panel"><h2>Dados e privacidade</h2><p>${esc(p.privacy)}</p><p>Consulte também a <a href="privacy.html">Política de Privacidade geral</a> e a seção específica desta extensão.</p></article><aside class="side-panel"><h2>Boas práticas</h2><ul class="feature-list"><li>Instale somente pela loja oficial.</li><li>Revise as permissões solicitadas.</li><li>Não exporte perfis ou arquivos que contenham dados sensíveis sem protegê-los.</li><li>Remova a extensão quando não precisar mais dela.</li></ul></aside></div></section>
<section class="tab-panel" role="tabpanel" id="panel-help" aria-labelledby="tab-help" hidden><div class="content-grid"><article class="content-panel"><h2>Problemas comuns</h2><ul class="trouble-list">${p.trouble.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article><aside class="side-panel"><h2>Como pedir suporte</h2><p>Informe o nome e versão da extensão, navegador e versão, endereço do site (se puder compartilhar), passos para reproduzir e mensagem de erro. Não envie senhas, cookies, tokens ou conteúdo privado.</p><a class="btn btn-ghost btn-small" href="support.html">Abrir central de suporte ↗</a></aside></div></section>
<section class="tab-panel" role="tabpanel" id="panel-faq" aria-labelledby="tab-faq" hidden><div class="content-panel"><h2>Perguntas frequentes</h2>${faqHtml}</div></section>
<section class="tab-panel" role="tabpanel" id="panel-stores" aria-labelledby="tab-stores" hidden><div class="content-panel"><h2>Instalação oficial</h2><p>Use sempre as lojas oficiais. Os links abaixo abrem a busca do produto dentro de cada loja até que os endereços individuais das listagens sejam cadastrados.</p><div class="store-panel"><div class="store-card"><div class="status-line">Chrome</div><h3>Chrome Web Store</h3><p>Pesquise ${esc(p.name)} na loja oficial do Chrome.</p><a class="btn btn-primary btn-small" href="${urls.chrome}" target="_blank" rel="noopener noreferrer">Abrir busca Chrome ↗</a></div><div class="store-card"><div class="status-line">Firefox</div><h3>Firefox Add-ons</h3><p>Pesquise ${esc(p.name)} no catálogo oficial da Mozilla.</p><a class="btn btn-primary btn-small" href="${urls.firefox}" target="_blank" rel="noopener noreferrer">Abrir busca Firefox ↗</a></div></div><div class="warning-panel">A listagem individual ainda precisa ser publicada. Não usamos IDs, slugs ou URLs de produto inventados. Depois da publicação, os endereços de busca serão substituídos pelos links permanentes de cada extensão.</div></div></section>
${p.checkout?`<section class="tab-panel" role="tabpanel" id="panel-purchase" aria-labelledby="tab-purchase" hidden>
 <div class="content-panel checkout-panel" id="purchase">
  <div class="eyebrow">Acesso permanente · pagamento único</div>
  <h2>Comprar MyFarmVision</h2>
  <p><strong>US$ 5,00</strong> · pague em SOL ou USDC na Solana Mainnet. Após a confirmação finalizada, a chave é enviada ao e-mail informado.</p>
  <form id="mfv-checkout-form" class="checkout-form">
   <label for="mfv-email">E-mail para receber a chave</label>
   <input id="mfv-email" type="email" required maxlength="254" placeholder="voce@exemplo.com">
   <label for="mfv-asset">Criptoativo</label>
   <select id="mfv-asset"><option value="USDC">USDC · 5,00 USDC</option><option value="SOL">SOL · conversão de US$ 5 na cotação do pedido</option></select>
   <button class="btn btn-primary" type="submit" id="mfv-buy">Criar pedido de pagamento</button>
  </form>
  <div id="mfv-checkout-result" class="checkout-result" aria-live="polite">Checkout será habilitado depois que o backend Supabase estiver configurado.</div>
  <p class="muted">Use o link Solana Pay para que a carteira inclua a referência exclusiva do pedido. Transferências manuais sem essa referência não são confirmadas automaticamente.</p>
 </div>
</section>`:''}
`;

 
 if(p.checkout){
  const form=document.getElementById('mfv-checkout-form');
  const result=document.getElementById('mfv-checkout-result');
  const buy=document.getElementById('mfv-buy');
  const config=window.LV_COMMERCE_CONFIG||{};
  const apiBase=String(config.apiBase||'').replace(/\/$/,'');
  const configured=()=>/^https:\/\/myfarmvision-license-api\.[a-z0-9-]+\.workers\.dev\/v1$/i.test(apiBase);
  const post=async(path,payload)=>{
   const response=await fetch(apiBase+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),cache:'no-store'});
   const data=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(data.error||'Não foi possível consultar o serviço comercial.');
   return data;
  };
  const savedOrderKey='lv_mfv_pending_order_v1';
  const saveOrder=o=>{try{localStorage.setItem(savedOrderKey,JSON.stringify(o));}catch{}};
  const clearOrder=()=>{try{localStorage.removeItem(savedOrderKey);}catch{}};
  const copy=async(value,button)=>{
   try{await navigator.clipboard.writeText(value);button.textContent='Copiado';}
   catch{button.textContent='Copie manualmente';}
  };
  const showLicense=(status,order)=>{
   const key=String(status.licenseKey||'');
   result.innerHTML=`<div class="checkout-order">
    <strong>Pagamento confirmado · Pedido ${escHtml(order.orderId)}</strong>
    <p>Licença permanente MyFarmVision. Uma ativação simultânea por PC.</p>
    <label for="mfv-issued-key">Sua chave de acesso</label>
    <input id="mfv-issued-key" readonly value="${escHtml(key)}" style="width:100%;padding:13px;background:#11110f;color:var(--text);border:1px solid var(--line);border-radius:8px">
    <div class="store-actions" style="margin-top:12px">
     <button type="button" class="btn btn-primary" id="mfv-copy-key">Copiar chave</button>
     <button type="button" class="btn btn-ghost" id="mfv-save-key">Salvar chave .txt</button>
    </div>
    <p class="muted">${status.emailStatus==='sent'?'Também enviamos a chave ao e-mail informado.':'A chave já está disponível nesta página. O envio de e-mail será repetido automaticamente quando o serviço estiver configurado.'}</p>
    <p class="muted">Guarde a chave. Para mudar de computador, revogue o vínculo no PC atual antes de ativar no novo.</p>
   </div>`;
   document.getElementById('mfv-copy-key').addEventListener('click',e=>copy(key,e.currentTarget));
   document.getElementById('mfv-save-key').addEventListener('click',()=>{
    const blob=new Blob([`MyFarmVision PRO — licença permanente\nPedido: ${order.orderId}\nChave: ${key}\n\nGuarde este arquivo em local seguro.\n`],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='MyFarmVision-Licenca.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
   });
   buy.disabled=false;
   buy.textContent='Comprar outra licença';
  };
  const renderOrder=order=>{
   result.innerHTML=`<div class="checkout-order">
    <strong>Pedido ${escHtml(order.orderId)}</strong>
    <p>Envie <b>${escHtml(order.amount)} ${escHtml(order.asset)}</b> para a carteira Solana abaixo.</p>
    <a class="btn btn-primary" href="${escHtml(order.paymentUri)}">Abrir carteira Solana ↗</a>
    <div class="checkout-copy"><span>Carteira: ${escHtml(order.wallet)}</span><button type="button" data-copy="${escHtml(order.wallet)}">Copiar carteira</button></div>
    <div class="checkout-copy"><span>Referência: ${escHtml(order.reference)}</span><button type="button" data-copy="${escHtml(order.reference)}">Copiar referência</button></div>
    <div class="checkout-copy"><span>Link de pagamento Solana Pay</span><button type="button" data-copy="${escHtml(order.paymentUri)}">Copiar link</button></div>
    <p class="muted">Cotação/pedido válido até ${new Date(order.expiresAt).toLocaleTimeString('pt-BR')} · rede Solana Mainnet.</p>
    <div id="mfv-payment-state" class="checkout-result" aria-live="polite">Aguardando confirmação automática na blockchain...</div>
   </div>`;
   result.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',()=>copy(button.dataset.copy,button)));
  };
  let pollTimer=null;
  let polling=false;
  let terminal=false;
  const pollOrder=async order=>{
   if(polling)return;
   polling=true;
   try{
    const status=await post('/order/status',{orderId:order.orderId,accessToken:order.accessToken});
    if(status.status==='issued'){
     terminal=true;
     if(pollTimer)clearTimeout(pollTimer);
     showLicense(status,order);
     return;
    }
    const state=result.querySelector('#mfv-payment-state');
    if(status.status==='expired'){
     terminal=true;
     if(pollTimer)clearTimeout(pollTimer);
     clearOrder();
     if(state)state.textContent='Pedido expirado. Se você pagou dentro do prazo, entre em contato com o suporte e informe o pedido.';
     buy.disabled=false;
     buy.textContent='Criar novo pedido';
     return;
    }
    if(state)state.textContent='Pagamento ainda não localizado. O sistema está verificando automaticamente a Solana; não envie novamente.';
   }catch(error){
    const state=result.querySelector('#mfv-payment-state');
    if(state)state.textContent='Não foi possível consultar agora. O pedido permanece salvo e a verificação automática continua no servidor.';
   }finally{
    polling=false;
    if(!terminal&&!pollTimer)pollTimer=setTimeout(async()=>{pollTimer=null;await pollOrder(order);},8000);
   }
  };
  if(!configured()){
   buy.disabled=true;
   result.textContent='Checkout temporariamente indisponível. A LukiVision está finalizando a conexão segura com o servidor de pagamentos.';
  }else{
   try{
    const saved=JSON.parse(localStorage.getItem(savedOrderKey)||'null');
    if(saved?.orderId&&saved?.accessToken&&Number(saved.expiresAt||0)+600000>Date.now()){
     buy.disabled=true;buy.textContent='Pedido em andamento';renderOrder(saved);void pollOrder(saved);
    }else if(saved)clearOrder();
   }catch{}
  }
  form.addEventListener('submit',async ev=>{
   ev.preventDefault();
   if(!configured()){result.textContent='Checkout indisponível: servidor ainda não configurado.';return;}
   if(pollTimer){clearTimeout(pollTimer);pollTimer=null;}
   terminal=false;
   buy.disabled=true;buy.textContent='Criando pedido...';result.textContent='Criando pedido seguro...';
   try{
    const order=await post('/order/create',{email:document.getElementById('mfv-email').value.trim(),asset:document.getElementById('mfv-asset').value});
    saveOrder(order);renderOrder(order);buy.disabled=true;buy.textContent='Pedido em andamento';void pollOrder(order);
   }catch(error){result.textContent=error.message;buy.disabled=false;buy.textContent='Criar pedido de pagamento';}
  });
 }

 const buttons=[...root.querySelectorAll('[data-tab]')];
 buttons.forEach(btn=>btn.addEventListener('click',()=>{const key=btn.dataset.tab;buttons.forEach(b=>b.setAttribute('aria-selected',String(b===btn)));tabDefs.forEach(([k])=>{const panel=document.getElementById(`panel-${k}`);if(panel)panel.hidden=k!==key;});}));
});
