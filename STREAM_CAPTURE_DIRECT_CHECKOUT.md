# Stream Capture: venda direta pelo site

Esta branch prepara a ficha do produto e o checkout no site LukiVision Labs. Ela não libera venda pública ainda: o checkout começa desligado até serem fornecidos a carteira pública recebedora e o projeto de backend/armazenamento.

## Fluxo preparado

1. O comprador escolhe SOL ou USDC e gera um pedido único de US$ 5.
2. O servidor grava apenas o hash de um token aleatório e associa a cobrança a uma referência Solana exclusiva.
3. `stream-capture-verify-order` consulta a rede em `finalized`, verifica referência, ativo, valor e destinatário.
4. Só um pedido confirmado pode obter uma URL assinada, válida por cinco minutos, para um objeto privado.
5. O código curto devolvido é um comprovante da compra. A extensão atual ainda não valida chaves nem bloqueia recursos por licença.

## Configuração necessária para ativar

- Criar projeto Supabase e aplicar `supabase/migrations/202612060001_stream_capture_checkout.sql`.
- Criar bucket **privado** e carregar nele o pacote Stream Capture final com todos os componentes realmente necessários.
- Implantar as três Edge Functions. Definir `verify_jwt = false` apenas nelas; cada pedido é autenticado por token aleatório de 256 bits.
- Definir secrets no backend: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SOLANA_RPC_URL`, `SOLANA_RECEIVER_WALLET`, `STREAM_CAPTURE_SITE_ORIGIN`, `LICENSE_HMAC_SECRET`, `STREAM_CAPTURE_STORAGE_BUCKET` e `STREAM_CAPTURE_OBJECT_PATH`.
- Configurar `site/payments-config.js` com `enabled: true` e `apiBase` apontando para o projeto Supabase. Esse arquivo é público: não colocar nele chave de serviço, seed phrase ou chave privada.
- A carteira deve ser uma chave pública Solana. Seed phrase/chave privada não deve ser enviada, armazenada ou incluída no site.
- Antes de vendas, revisar termos, política de reembolso, impostos e obrigações locais aplicáveis.

## Limitações que precisam ser resolvidas antes da venda

- A venda/download ainda não está ativa neste branch. A carteira, o servidor Supabase e o pacote privado não estão configurados.
- O código de compra não ativa a extensão: a versão atual não tem tela/rotina de validação de licença. Não anunciar bloqueio técnico por chave até integrar e revisar essa função nos builds de cada navegador.
- O pacote de referência precisa ser auditado quanto ao Native Helper/FFmpeg e seus instaladores. Não prometer que arquivos externos estão no ZIP sem confirmar o conteúdo final.
- Download direto não elimina a instalação manual nem as restrições do navegador; Firefox pode exigir um XPI assinado e Chrome pode exigir modo de desenvolvedor ou distribuição aprovada.
- A busca e verificação de pagamentos foi preparada para Solana mainnet e USDC SPL oficial. SOL usa cotação USD no momento da criação do pedido; transações são conferidas contra o valor exato mostrado.

## Arquivos

- `site/payments-config.js`: configuração pública desativada por padrão.
- `site/stream-capture-checkout.js`: interface do pedido, comprovante e download pós-pagamento.
- `supabase/functions/`: geração de cobrança, verificação e emissão de link assinado.
- `supabase/migrations/`: tabela privada de pedidos.
