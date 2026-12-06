# MyFarmVision — checkout automático sem domínio pago

## Modelo
- US$ 5,00, pagamento único, acesso permanente.
- SOL ou USDC na Solana Mainnet.
- Uma ativação simultânea por PC Windows.
- Transferência: revogar no PC antigo ou solicitar desvinculação administrativa após verificar a compra.

## Fluxo automático
1. O checkout cria um pedido e uma referência Solana Pay exclusiva.
2. O comprador abre a carteira e envia o valor para a carteira da LukiVision Labs.
3. O Cloudflare Worker detecta a transação pela referência, valida destinatário, ativo, valor, mint oficial USDC e finalização na blockchain.
4. Um Cron executa a verificação a cada minuto, mesmo se a página do comprador for fechada.
5. O servidor emite uma chave permanente uma única vez, armazena o hash e guarda uma cópia criptografada para entrega.
6. O Mailjet envia a chave automaticamente. A página do pedido também exibe e permite salvar a chave como alternativa de entrega.
7. O host Windows cria uma chave ECDSA P-256 não exportável no TPM quando disponível, com fallback ao Windows CNG Software KSP.
8. Ativação, validação e revogação usam desafios criptográficos assinados pelo PC.

## Infraestrutura
- Site estático: GitHub Pages (lukifaria.github.io/lukivisionlabs).
- API: Cloudflare Workers, URL gratuita workers.dev.
- Banco: Cloudflare D1.
- Verificação de pagamento: Solana RPC Mainnet e referência Solana Pay.
- E-mail: Mailjet. Não exige domínio pago para o piloto: permite verificar individualmente um endereço remetente; Gmail/Outlook podem ter maior risco de spam/falha de entrega.

## Setup
O pacote de desenvolvimento contém SETUP_AUTOMATICO.ps1. Execute no Windows para instalar dependências, autenticar no Cloudflare, criar D1, aplicar o schema, gerar segredos, configurar carteira, publicar Worker/Cron, atualizar endpoint local, compilar o host nativo e gerar o ZIP comercial ofuscado.

É necessário concluir uma vez o login Cloudflare e, se quiser e-mail automático, criar uma conta Mailjet e confirmar o remetente. O script salva o token administrativo localmente, fora do ZIP.

Após o setup, publique o commerce-config.js gerado na raiz do repositório para habilitar o checkout do GitHub Pages. Não coloque API keys, segredos, token administrativo ou chave privada da carteira no GitHub.

## Segurança e limites
- Nenhuma seed phrase ou private key Solana é solicitada.
- O backend não confia em status enviado pelo navegador; ele consulta a blockchain e aguarda finalized.
- SOL usa cotação pública no momento do pedido; se a cotação estiver indisponível/desatualizada, a criação do pedido SOL falha fechada e USDC permanece disponível.
- A ofuscação dificulta leitura casual, mas não impede inspeção absoluta de JavaScript no cliente. A segurança real fica no servidor e na chave não exportável do Windows.
- TPM/CNG dificulta clonagem; não existe garantia absoluta contra administrador local ou comprometimento do próprio computador.
- Faça testes de ponta a ponta antes de divulgar ou aceitar pagamentos de clientes.
