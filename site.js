document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.getElementById('product-grid'); if(!grid)return;
 const entries=Object.entries(PRODUCTS);
 grid.innerHTML=entries.map(([id,p],i)=>{const urls=storeSearchUrls(p);const featured=i===0;return `<article class="product-card ${featured?'featured':''}"><div><div class="card-top"><span class="eyebrow">${p.category}</span><span class="pill">v${p.versionLabel||p.version}</span></div><h3>${p.name}</h3><p>${p.summary}</p><div class="card-actions"><a href="product.html?id=${id}">Descrição e guia ↗</a><a href="${urls.chrome}" target="_blank" rel="noopener noreferrer">Chrome Store ↗</a><a href="${urls.firefox}" target="_blank" rel="noopener noreferrer">Firefox Add-ons ↗</a></div></div><img class="card-image" src="${p.image}" alt="Ícone de ${p.name}"></article>`}).join('');
});
