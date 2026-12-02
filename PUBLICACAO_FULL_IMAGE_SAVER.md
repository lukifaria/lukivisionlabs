# FULL IMAGE SAVER — material de publicação

## Identificação
- Nome: FULL IMAGE SAVER
- Chrome: 1.0.2
- Firefox: 1.0.2
- Categoria sugerida: Produtividade
- Função principal: localizar, selecionar e baixar imagens detectáveis na página aberta.

## Descrição curta
Encontre, selecione e baixe em lote imagens detectáveis na página aberta.

## Descrição longa
O FULL IMAGE SAVER ajuda a localizar imagens em uma página e baixar somente os arquivos escolhidos.

Escaneie a página atual, percorra o conteúdo para tentar revelar imagens carregadas sob demanda, visualize miniaturas e selecione os arquivos individualmente ou em conjunto. Os downloads são iniciados pelo navegador e organizados na pasta FULL_IMAGE_SAVER.

### Recursos
- Escanear imagens já carregadas na página.
- Percorrer a página para tentar detectar imagens lazy-load.
- Ler elementos `img` e `source`.
- Reconhecer atributos comuns de lazy-load e `srcset`.
- Localizar links diretos para arquivos de imagem.
- Identificar URLs em estilos inline.
- Visualizar miniaturas e domínios.
- Selecionar imagens individualmente ou todas.
- Baixar vários arquivos em lote.

### Permissões — justificativas
- `downloads`: iniciar downloads dos arquivos selecionados.
- `activeTab`: consultar a aba atual após a ação do usuário.
- `<all_urls>`: executar a leitura dos elementos e links de imagem em sites variados, necessária à função principal.

### Limitações que devem permanecer claras
- Não garante captura de todas as imagens de qualquer site.
- Imagens `blob:`, `data:`, canvas, Shadow DOM fechado e conteúdo protegido podem não ser acessíveis.
- A versão atual lê URLs de CSS presentes em atributos `style` inline; imagens definidas apenas em folhas CSS externas podem não ser detectadas.
- Páginas infinitas ou que exigem cliques/interações podem precisar de carregamento manual.
- Não contorna login, proteção ou restrições de acesso.

### Capturas de tela recomendadas
1. Popup com a lista de imagens e miniaturas.
2. Botões Escanear página e Rolar e escanear.
3. Seleção individual e Selecionar todas.
4. Download em lote concluído na pasta FULL_IMAGE_SAVER.

## Privacidade
A análise da página ocorre localmente. As URLs escolhidas são passadas à API de downloads do navegador, que busca os arquivos nas origens. Não declarar envio da lista de imagens a servidor da LukiVision.

## Doações
- Mercado Pago: https://link.mercadopago.com.br/lukifaria
- Stripe: https://donate.stripe.com/8x228qfNYaaK0l7bMSgIo00
