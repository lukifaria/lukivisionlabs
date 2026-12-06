const PRODUCTS = {
  "browser-vision": {
    "name": "Browser Vision",
    "version": "0.9.22",
    "category": "Automação visual",
    "badge": "Automação",
    "image": "assets/products/browser-vision.png",
    "summary": "Grave rotas, crie SmartMacros e automatize tarefas repetitivas em páginas compatíveis, com teste seguro antes da execução.",
    "what": "O Browser Vision registra ações do usuário e permite organizá-las em rotas e regras. A build inclui gravação de cliques, campos e teclas; execução por etapas; condições de texto, DOM, imagem e pixel; loops; espera; intervalos variáveis configuráveis; histórico; importação e exportação de perfis JSON. O modo Dry-run começa ativado para validar a rota antes de permitir ações reais.",
    "use": [
      "Abra o site que você tem autorização para automatizar.",
      "Clique no Browser Vision e crie uma rota com um nome fácil de reconhecer.",
      "Use Gravar rota e execute manualmente a sequência que deseja registrar.",
      "Abra o editor SmartMacro para revisar etapas, condições, ações e loops.",
      "Salve e execute primeiro com Dry-run ligado.",
      "Confira os alvos e o histórico; desligue Dry-run somente quando estiver seguro.",
      "Use Parar para interromper a execução e exporte o perfil JSON para backup."
    ],
    "permissions": [
      [
        "storage",
        "Guarda rotas, preferências, sessões e histórico no perfil do navegador."
      ],
      [
        "tabs",
        "Identifica a aba ativa e mantém o contexto da rota."
      ],
      [
        "activeTab / scripting",
        "Permite atuar na página quando o usuário inicia a ferramenta."
      ],
      [
        "Acesso a sites (host permissions)",
        "A automação e os content scripts precisam observar os elementos das páginas autorizadas. A versão atual solicita acesso amplo para permitir rotas em sites diferentes."
      ]
    ],
    "privacy": "As rotas, capturas visuais e configurações são armazenadas localmente no navegador. O pacote não contém serviço de telemetria nem endpoint de conta. O usuário deve evitar gravar senhas ou dados pessoais em perfis exportados; o armazenamento local não é um cofre criptográfico.",
    "limits": [
      "Ações são DOM/sintéticas; jogos que exigem eventos isTrusted podem ignorá-las.",
      "Canvas/WebGL podem exigir seleção visual e ainda assim não responder a eventos sintéticos.",
      "OCR amplo, busca visual avançada e controle de programas .exe não fazem parte desta build.",
      "Não burla anti-cheat, CAPTCHA, DRM, paywalls ou controles de segurança."
    ],
    "trouble": [
      "Se o painel não aparecer, recarregue a extensão e a aba do site.",
      "Se a seleção não iniciar, confira se a página permite scripts de extensão.",
      "Se o jogo ignorar o clique, teste o Dry-run e valide se o elemento aceita eventos do navegador.",
      "Se uma rota ficar desatualizada após mudança do site, grave novamente os seletores afetados."
    ],
    "storeRisk": "A automação deve ser descrita como ferramenta controlada pelo usuário. Não anuncie bypass de anti-cheat, CAPTCHA, DRM ou automação de serviços de terceiros sem autorização."
  },
  "browserguard": {
    "name": "BrowserGuard",
    "version": "1.1.5",
    "category": "Desempenho e proteção",
    "badge": "Desempenho",
    "image": "assets/products/browserguard.png",
    "summary": "Ajuste o limite de quadros e bloqueie domínios conhecidos de mineração, aba por aba.",
    "what": "O BrowserGuard combina um limitador de chamadas requestAnimationFrame com regras declarativas para bloquear uma lista pequena de domínios associados a mineração. A ativação é individual por aba e a nova build pede permissão apenas para a origem atual. Os perfis de FPS disponíveis são 5, 10, 15, 20, 30 e 60.",
    "use": [
      "Abra a página que deseja ajustar.",
      "Clique no BrowserGuard.",
      "Ative a proteção da aba e conceda acesso somente ao domínio atual.",
      "Escolha o FPS desejado. 30 FPS é um ponto inicial; 60 FPS restaura a taxa nativa.",
      "Desative a proteção para voltar ao comportamento original.",
      "Para outro domínio, repita a autorização naquele site."
    ],
    "permissions": [
      [
        "storage",
        "Mantém preferências e estado temporário da sessão."
      ],
      [
        "tabs",
        "Identifica a aba e o domínio que o usuário selecionou."
      ],
      [
        "scripting",
        "Aplica o limitador na página ativa."
      ],
      [
        "declarativeNetRequest",
        "Bloqueia somente os domínios incluídos na lista de regras."
      ],
      [
        "activeTab / optional host permissions",
        "Permite acesso temporário ou por origem, solicitado quando o usuário ativa a proteção."
      ]
    ],
    "privacy": "Preferências e estado por aba ficam no armazenamento local/de sessão do navegador. A build de publicação não ativa API comercial, não envia telemetria e não coleta conteúdo da página. A regra de rede bloqueia domínios listados sem transmitir o histórico de navegação.",
    "limits": [
      "Não limita diretamente RAM, CPU, GPU ou Web Workers.",
      "Não é antivírus e não bloqueia todos os mineradores.",
      "O limitador atua sobre requestAnimationFrame; páginas que não usam essa API podem não apresentar mudança.",
      "O bloqueio de rede cobre somente os domínios que estão na lista interna."
    ],
    "trouble": [
      "Se a proteção não aplicar, confirme que autorizou a origem exibida no popup.",
      "Se o site mudar de domínio, autorize a nova origem.",
      "Se a animação ficar lenta, escolha 60 FPS ou desative a proteção.",
      "Se uma página não usar requestAnimationFrame, o controle de FPS pode não alterar seu comportamento."
    ],
    "storeRisk": "A listagem deve evitar prometer redução de CPU/RAM/GPU ou proteção antivírus. Descrever exatamente o limite de requestAnimationFrame e a lista de domínios."
  },
  "manga-to-pdf": {
    "name": "Manga to PDF",
    "version": "1.5.11",
    "category": "Leitura e exportação",
    "badge": "Leitura",
    "image": "assets/products/manga-to-pdf.png",
    "summary": "Exporte capítulos que você tem autorização para salvar em PDF ou ZIP, preservando a ordem das páginas.",
    "what": "A extensão identifica imagens reais do leitor, considera srcset e atributos lazy-load, percorre a página para ativar imagens progressivas e monta PDF ou ZIP. Há perfis específicos para MangaDash, MangaKatana, AnimeAllStar e LycanToons. O PDF pode incorporar JPEG sem recompressão; o ZIP preserva os bytes originais das imagens acessíveis.",
    "use": [
      "Abra um capítulo compatível e aguarde o leitor terminar de carregar.",
      "Clique no Manga to PDF e escolha PDF ou ZIP.",
      "Inicie a extração. O sistema percorre a página para ativar imagens lazy-load.",
      "Quando solicitado, autorize somente os servidores de imagem necessários.",
      "Se aparecerem novos servidores durante a varredura, clique novamente em Autorizar e extrair.",
      "Acompanhe o progresso e confira o arquivo gerado."
    ],
    "permissions": [
      [
        "activeTab / scripting",
        "Executa a leitura somente na página em que o usuário inicia a captura."
      ],
      [
        "downloads",
        "Salva o PDF ou ZIP gerado no gerenciador de downloads."
      ],
      [
        "optional host permissions",
        "Solicita acesso aos servidores HTTP/HTTPS de imagens identificados durante a extração, em vez de pedir acesso geral na instalação."
      ]
    ],
    "privacy": "A extração e a montagem do arquivo ocorrem localmente. A extensão solicita permissões de origem apenas para os servidores de imagem necessários. Não há conta, telemetria ou envio do capítulo para um servidor da LukiVision.",
    "limits": [
      "Não contorna DRM, paywalls, login ou proteção de conteúdo.",
      "Não garante captura em leitores que criptografam imagens, usam canvas protegido por CORS ou bloqueiam downloads.",
      "Se uma imagem não estiver acessível, o relatório deve indicar a lacuna; não inventa páginas.",
      "GIF no PDF é estático; o ZIP mantém o arquivo original quando acessível."
    ],
    "trouble": [
      "Se a primeira página vier em branco, recarregue o capítulo e aguarde o leitor estabilizar antes de iniciar.",
      "Se a última página faltar, confira o contador do leitor e tente novamente após a rolagem completa.",
      "Se a autorização for negada, conceda acesso ao host de imagem exibido e repita a extração.",
      "Se o PDF ficar parcial, use o diagnóstico do capítulo para identificar páginas inacessíveis."
    ],
    "storeRisk": "A listagem deve enfatizar exportação de conteúdo próprio ou autorizado e declarar que não contorna DRM, paywalls ou restrições. A aprovação depende da avaliação de uso e dos sites suportados."
  },
  "m3u8-player": {
    "name": "M3U8 Live Player",
    "version": "1.3.3",
    "category": "Reprodução de mídia",
    "badge": "Player",
    "image": "assets/products/m3u8-player.png",
    "summary": "Abra HLS/M3U8, segmentos e mídia direta em um player dedicado, com fallback local opcional.",
    "what": "O player abre URLs HLS/M3U8, segmentos reconhecidos e mídia direta compatível com os codecs do navegador. Também pode abrir um vídeo do YouTube como player incorporado. RTMP/RTMPS e alguns fallbacks de remux HLS dependem do Native Helper local e do FFmpeg; esse componente externo não está incluído nos arquivos recebidos nesta atualização.",
    "use": [
      "Copie uma URL de mídia que você tem autorização para reproduzir.",
      "Clique no M3U8 Live Player.",
      "Cole a URL HTTP/HTTPS ou HLS/M3U8 no campo.",
      "Clique em Abrir player.",
      "Se o servidor exigir Referer/Origin, abra o player a partir da página de origem e permita o acesso solicitado.",
      "Para RTMP/RTMPS, instale primeiro o Native Helper compatível e o FFmpeg."
    ],
    "permissions": [
      [
        "tabs",
        "Abre e atualiza a aba do player."
      ],
      [
        "webNavigation",
        "Identifica navegações para URLs de mídia e redireciona os formatos suportados para o player."
      ],
      [
        "webRequest",
        "Observa metadados de requisições para identificar o contexto de reprodução."
      ],
      [
        "declarativeNetRequestWithHostAccess",
        "Aplica regras temporárias e restritas à aba para reproduzir fontes que exigem cabeçalhos de origem."
      ],
      [
        "nativeMessaging",
        "Comunica-se com o Native Helper local quando o recurso de remux/RTMP é solicitado."
      ],
      [
        "Host permissions HTTP/HTTPS",
        "Necessárias para observar e reproduzir mídia em sites diferentes."
      ]
    ],
    "privacy": "A extensão observa URLs e metadados de requisições para identificar fluxos e, em alguns casos, aplica cabeçalhos de contexto na aba do player. Não há telemetria da LukiVision. O Native Helper é um componente local separado e pode receber a URL e os metadados necessários ao fluxo solicitado.",
    "limits": [
      "RTMP/RTMPS exige Native Helper e FFmpeg, que não estão incluídos neste kit.",
      "HLS depende de codecs, CORS, autenticação e compatibilidade do servidor.",
      "O navegador pode não decodificar contêineres como MKV/AVI/FLV sem remux.",
      "Não contorna DRM, paywalls ou autenticação."
    ],
    "trouble": [
      "Se o HLS abrir sem imagem, teste a URL master.m3u8 e confira se o servidor permite CORS.",
      "Se o player informar falha na ponte local, instale e registre o Native Helper correto.",
      "Se um segmento isolado não reproduzir, procure a playlist master ou o manifesto pai.",
      "Se o site exigir Referer/Origin, abra o player a partir da página original."
    ],
    "storeRisk": "A loja precisa receber o Native Helper como dependência claramente documentada, com instalador, código revisável e host manifest válido. Não publique até anexar e validar esse componente."
  },
  "stream-capture": {
    "name": "Stream Capture",
    "version": "4.4.21",
    "category": "Captura de mídia",
    "badge": "Captura",
    "image": "assets/products/stream-capture.png",
    "summary": "Detecte fluxos de mídia e capture transmissões que você possui ou tem autorização para gravar.",
    "what": "O pacote detecta HLS/M3U8, DASH e mídia direta, apresenta URLs e metadados do fluxo e oferece painel de gravação. O Chrome inclui fallback de captura integral da aba; o Firefox usa a captura do elemento/player quando suportada. Conversão/remux MP4/MP3, RTMP e resolução avançada dependem do Native Helper local e do FFmpeg, que não foram enviados nesta atualização.",
    "use": [
      "Abra uma página com um fluxo que você tem autorização para gravar.",
      "Clique no Stream Capture e aguarde a detecção.",
      "Escolha um fluxo compatível e abra o painel de gravação.",
      "Selecione o modo disponível no navegador e defina o destino.",
      "Inicie a gravação e acompanhe o status.",
      "Finalize e confira o arquivo. Se a conversão exigir helper, instale a dependência separadamente."
    ],
    "permissions": [
      [
        "webRequest",
        "Observa URLs e metadados de requisições de mídia nas páginas acessadas."
      ],
      [
        "tabs / activeTab",
        "Relaciona o fluxo à aba de origem e abre o gravador."
      ],
      [
        "scripting",
        "Lê elementos de mídia e injeta o detector."
      ],
      [
        "downloads",
        "Entrega os arquivos gerados."
      ],
      [
        "nativeMessaging",
        "Conecta ao Native Helper local para FFmpeg e tarefas avançadas."
      ],
      [
        "clipboardWrite",
        "Copia links quando o usuário solicita."
      ],
      [
        "tabCapture (Chrome)",
        "Permite capturar a aba inteira quando o usuário inicia esse modo."
      ],
      [
        "Host permissions HTTP/HTTPS",
        "O detector universal precisa observar recursos carregados de diferentes sites."
      ]
    ],
    "privacy": "A extensão observa URLs, tipos e metadados de requisições de mídia. Esta build de publicação não lê cookies nem cabeçalhos Cookie/Authorization; a leitura automática da área de transferência foi removida. Quando usado, o Native Helper local recebe a URL e os metadados necessários à tarefa solicitada. Não há telemetria da LukiVision.",
    "limits": [
      "O Native Helper/FFmpeg não está incluído; MP3/MP4 por remux, RTMP e resolução avançada dependem dele.",
      "Firefox não oferece o fallback tabCapture usado no Chrome; a captura integral da aba não está disponível na build Firefox.",
      "O código de origem recebido ainda contém resolução/download de YouTube via yt-dlp; não enviar à Chrome Web Store antes de remover e verificar esse caminho.",
      "Não contorna DRM/Widevine, HLS criptografado, paywalls ou restrições de acesso.",
      "Acesso e gravação dependem dos direitos do usuário e das regras do site."
    ],
    "trouble": [
      "Se nenhum fluxo aparecer, reproduza a mídia por alguns segundos e atualize a lista.",
      "Se o link expirou, volte à página original e deixe o fluxo ser detectado novamente.",
      "Se a conversão falhar, confirme se o Native Helper e o FFmpeg estão instalados.",
      "No Firefox, use o modo de captura do player quando disponível; a captura integral da aba não é suportada."
    ],
    "storeRisk": "BLOQUEADOR DE PUBLICAÇÃO: o pacote de origem recebido inclui resolução/download de YouTube via yt-dlp. A Chrome Web Store proíbe extensões que facilitem download de vídeos do YouTube. A build atual precisa de remoção verificável desse caminho antes de envio. A dependência Native Helper também precisa ser fornecida e auditada."
  },
  "popup-blocker": {
    "name": "Popup Blocker Lite",
    "version": "1.0.1",
    "category": "Navegação",
    "badge": "Navegação",
    "image": "assets/products/popup-blocker.png",
    "summary": "Reduza janelas popup classificadas pelo próprio navegador e mantenha exceções por domínio.",
    "what": "A extensão observa novas janelas criadas por uma aba e fecha somente as janelas que o navegador classifica como popup. O usuário pode permitir popups em domínios específicos e acompanhar contadores gerais e por site. Não injeta scripts e não monitora o tráfego de rede.",
    "use": [
      "Instale e mantenha a proteção ativada.",
      "Abra o popup da extensão para ver o estado do bloqueio.",
      "Para permitir um popup legítimo, escolha Permitir popups neste site.",
      "Para remover a exceção, escolha Bloquear popups neste site.",
      "Use o contador para acompanhar os bloqueios realizados."
    ],
    "permissions": [
      [
        "tabs",
        "Identifica a aba que abriu a nova janela e consulta o domínio de origem."
      ],
      [
        "storage",
        "Armazena a lista de exceções e os contadores localmente."
      ],
      [
        "windows",
        "Fecha apenas janelas classificadas pelo navegador como popup."
      ]
    ],
    "privacy": "Não injeta código, não lê o conteúdo das páginas e não inspeciona requisições de rede. Armazena apenas preferências de domínio e contadores no perfil local do navegador.",
    "limits": [
      "Não bloqueia anúncios em geral.",
      "Não fecha novas abas normais, Ctrl+clique ou links legítimos abertos em outra aba.",
      "Alguns sites usam abas normais para publicidade; esta versão não as fecha para evitar falsos positivos."
    ],
    "trouble": [
      "Se uma janela não for bloqueada, confira se o navegador a abriu como janela popup e não como nova aba.",
      "Se um site legítimo for bloqueado, adicione uma exceção para o domínio.",
      "Se o contador não atualizar, reabra o popup da extensão."
    ],
    "storeRisk": "Descrever claramente a limitação: bloqueia somente janelas que o navegador classifica como popup. Não anunciar bloqueio universal de anúncios."
  },
  "auto-refresh": {
    "name": "Auto Refresh Lite",
    "version": "2.0.1",
    "category": "Produtividade",
    "badge": "Produtividade",
    "image": "assets/products/auto-refresh.png",
    "summary": "Atualize automaticamente somente a aba escolhida, com intervalos a partir de 5 segundos.",
    "what": "O Auto Refresh Lite mantém um intervalo independente por aba. A extensão injeta o temporizador somente depois que o usuário escolhe a página e autoriza a origem atual. O estado é guardado localmente e rearmado após a recarga da mesma origem.",
    "use": [
      "Abra a página HTTP/HTTPS que deseja atualizar.",
      "Clique no ícone da extensão.",
      "Escolha um intervalo predefinido ou informe um valor personalizado (mínimo de 5 segundos).",
      "Clique em Iniciar e autorize o acesso somente ao domínio atual.",
      "Use Parar para encerrar a atualização."
    ],
    "permissions": [
      [
        "tabs",
        "Identifica a aba escolhida e recarrega somente essa aba."
      ],
      [
        "storage",
        "Guarda o intervalo e o estado por aba."
      ],
      [
        "scripting",
        "Injeta o temporizador na página escolhida."
      ],
      [
        "activeTab / optional host permissions",
        "Solicita acesso somente à origem atual quando o usuário inicia o recurso."
      ]
    ],
    "privacy": "Não lê o texto, formulários ou conteúdo da página. Usa URL, ID da aba e intervalo configurado. As configurações ficam no armazenamento local e não são transmitidas a servidores externos.",
    "limits": [
      "Não funciona em páginas internas do navegador ou páginas protegidas.",
      "Uma navegação para outro domínio exige nova autorização.",
      "Atualizar a página pode interromper formulários não enviados, downloads iniciados pela página ou atividades em andamento."
    ],
    "trouble": [
      "Se não iniciar, confira se a URL começa com HTTP ou HTTPS e autorize a origem exibida.",
      "Se a contagem parar, reabra o popup para atualizar o status.",
      "Se mudar de domínio, conceda acesso ao novo domínio."
    ],
    "storeRisk": "A listagem deve explicar que o recarregamento é iniciado pelo usuário e pode interromper atividades na página."
  },
  "video-fullscreen": {
    "name": "Video Tab Fullscreen",
    "version": "1.1.2",
    "category": "Conforto visual",
    "badge": "Vídeo",
    "image": "assets/products/video-fullscreen.png",
    "summary": "Amplie o vídeo ou player compatível para ocupar a área da aba e restaure com ESC.",
    "what": "Ao clicar no ícone, a extensão procura o melhor elemento de mídia visível (vídeo, iframe ou player incorporado) e amplia o alvo para a área da aba. O segundo clique ou ESC restaura a estrutura original da página. O código só é injetado na aba ativa após o clique.",
    "use": [
      "Abra uma página com vídeo.",
      "Clique no ícone Video Tab Fullscreen.",
      "Aguarde o player ocupar a área disponível.",
      "Pressione ESC para restaurar a página.",
      "Clique novamente no ícone para alternar o estado."
    ],
    "permissions": [
      [
        "activeTab",
        "Autoriza temporariamente o acesso à aba após o clique do usuário."
      ],
      [
        "scripting",
        "Injeta o código de expansão somente na aba ativa."
      ],
      [
        "tabs / webNavigation",
        "Identifica frames e envia o comando ao frame que contém o player."
      ]
    ],
    "privacy": "Não coleta histórico, URLs ou conteúdo de mídia. O código é injetado somente na aba ativa após a ação do usuário e não envia dados para servidores.",
    "limits": [
      "Players protegidos por DRM, canvas, Shadow DOM fechado ou regras especiais podem não ser ampliados.",
      "O recurso amplia o player dentro da página; não substitui o fullscreen nativo do navegador.",
      "Em alguns sites, o iframe inteiro é ampliado em vez do vídeo interno."
    ],
    "trouble": [
      "Se nada acontecer, confirme que o player está visível e tem tamanho suficiente.",
      "Se a tela ficar preta, pressione ESC e use o fullscreen nativo do player.",
      "Se houver vários vídeos, a extensão escolhe o candidato visível com maior pontuação."
    ],
    "storeRisk": "A listagem deve explicar que o resultado depende da estrutura do player e que o usuário inicia a injeção por clique."
  },

  "full-pdf-editor": {
    "name": "FULL PDF EDITOR",
    "version": "Chrome 1.1.2 · Firefox 1.1.3",
    "versionLabel": "Chrome 1.1.2 · Firefox 1.1.3",
    "category": "Produtividade · PDF",
    "badge": "PDF",
    "image": "assets/products/full-pdf-editor.png",
    "summary": "Leia, anote, assine visualmente e organize documentos PDF diretamente no navegador.",
    "what": "O FULL PDF EDITOR combina um leitor integrado baseado em PDF.js com ferramentas locais de anotação e organização. A extensão pode redirecionar navegações principais para URLs terminadas em .pdf ao leitor interno e também permite abrir arquivos pelo seletor do leitor. Inclui realce, comentários, texto livre, desenho à mão livre, carimbos com imagem e assinatura visual. O menu Página permite inserir uma página em branco, duplicar ou excluir a página atual. Também há uma ferramenta para substituir determinados trechos de texto original quando o PDF usa fontes e codificações compatíveis.",
    "use": [
      "Instale a versão correspondente ao navegador pela loja oficial.",
      "Abra um link direto para um PDF. Quando a navegação for reconhecida, o documento será aberto no leitor interno.",
      "Se o PDF não abrir automaticamente, clique no ícone da extensão e use Abrir PDF para escolher o arquivo baixado.",
      "Use as ferramentas de realce, comentário, texto livre, desenho, carimbo ou assinatura visual na barra do leitor.",
      "Abra o menu Página para inserir uma página em branco, duplicar, excluir ou tentar editar um trecho de texto original compatível.",
      "Use o comando de baixar/salvar do leitor para exportar uma cópia e confira o arquivo final antes de compartilhá-lo."
    ],
    "permissions": [
      ["webNavigation", "Detecta navegações no quadro principal para URLs de PDF e encaminha o documento ao leitor interno da extensão."],
      ["activeTab", "Permite usar o contexto da aba atual quando o usuário clica no ícone da extensão."],
      ["Acesso a sites HTTP/HTTPS", "Permite buscar o arquivo PDF diretamente no endereço de origem. A permissão é ampla para reconhecer documentos em diferentes sites."],
      ["Acesso a URLs de arquivo (file://)", "Permite abrir PDFs locais quando o usuário também ativa a opção de permitir acesso a URLs de arquivo nas configurações da extensão."]
    ],
    "privacy": "O leitor e as ferramentas de edição processam o documento localmente no navegador. Quando um PDF está hospedado em um site, a extensão busca o arquivo diretamente na origem, usando as credenciais da sessão do próprio site quando disponíveis. O conteúdo do documento não é enviado a servidores da LukiVision Labs. Os botões de doação abrem provedores externos e são opcionais.",
    "limits": [
      "A abertura automática é destinada a navegações principais cujo caminho termina em .pdf. Visualizadores incorporados, endereços sem extensão .pdf ou downloads controlados pelo site podem exigir abrir manualmente uma cópia do arquivo.",
      "Se o documento exigir autenticação especial, não permitir a leitura pela extensão ou não retornar um PDF válido, baixe uma cópia e use Abrir PDF.",
      "A substituição de texto original só funciona em trechos com fontes e codificações compatíveis (Base14/WinAnsi sem mapa ToUnicode). Para outros PDFs, use texto livre, realce ou comentários.",
      "A assinatura oferecida é visual e não equivale a certificado digital, assinatura qualificada ou validação criptográfica de identidade.",
      "PDFs protegidos por senha, criptografia, assinaturas existentes ou estruturas incomuns podem limitar a edição e a exportação."
    ],
    "trouble": [
      "Se o PDF não for interceptado, confira se o endereço termina em .pdf ou baixe o arquivo e abra-o pelo botão Abrir PDF.",
      "Se um PDF local não abrir, entre nas configurações da extensão e ative Permitir acesso a URLs de arquivo.",
      "Se o site exigir login ou o leitor informar que o conteúdo não é um PDF válido, baixe o documento pelo próprio site e selecione a cópia local.",
      "Se Editar texto original não encontrar trechos compatíveis, use as ferramentas de texto livre e anotação.",
      "Se uma alteração não aparecer no arquivo exportado, salve novamente pelo comando de download do leitor e abra a cópia gerada para conferir."
    ],
    "faq": [
      ["O FULL PDF EDITOR substitui qualquer texto de qualquer PDF?", "Não. A substituição direta depende da fonte e da codificação usadas no documento. Quando não há compatibilidade, as ferramentas de anotação e texto livre continuam sendo alternativas."],
      ["A assinatura tem validade de certificado digital?", "Não. O recurso insere uma assinatura visual digitada, desenhada ou baseada em imagem. Ele não emite certificado nem valida identidade criptograficamente."],
      ["Meus documentos são enviados para a LukiVision?", "Não. O processamento ocorre no navegador. Para PDFs hospedados, o arquivo é solicitado diretamente ao site de origem."],
      ["Por que alguns PDFs não abrem automaticamente?", "A abertura automática reconhece navegações principais para endereços com caminho terminado em .pdf. Visualizadores próprios, URLs diferentes e arquivos locais podem exigir abertura manual."]
    ],
    "donation": true,
    "storeRisk": "A listagem deve explicar a finalidade de webNavigation e do acesso amplo a sites: reconhecer e carregar PDFs de diferentes origens. Não anunciar edição irrestrita de todo texto nem assinatura digital certificada. Informar que a substituição de texto original é limitada a fontes/codificações compatíveis e que file:// exige ativação pelo usuário."
  },
  "full-image-saver": {
    "name": "FULL IMAGE SAVER",
    "version": "Chrome 1.0.2 · Firefox 1.0.2",
    "versionLabel": "Chrome 1.0.2 · Firefox 1.0.2",
    "category": "Produtividade · Imagens",
    "badge": "Imagens",
    "image": "assets/products/full-image-saver.png",
    "summary": "Localize imagens na página aberta, selecione as desejadas e baixe várias de uma só vez.",
    "what": "O FULL IMAGE SAVER analisa elementos img e source, atributos comuns de carregamento tardio, srcset, links diretos para arquivos de imagem e URLs declaradas em atributos style inline. A lista é apresentada com miniaturas, origem e domínio para que o usuário possa selecionar arquivos individualmente ou em conjunto. O modo Rolar e escanear percorre a página para tentar revelar imagens carregadas durante a rolagem. Os downloads são iniciados pelo navegador e organizados na pasta FULL_IMAGE_SAVER.",
    "use": [
      "Instale a versão correspondente ao navegador pela loja oficial.",
      "Abra a página que contém as imagens que você tem autorização para salvar.",
      "Clique no ícone FULL IMAGE SAVER e escolha Escanear página para procurar imagens já carregadas.",
      "Use Rolar e escanear para percorrer a página e tentar localizar imagens carregadas sob demanda.",
      "Revise as miniaturas, desmarque o que não deseja e use Selecionar todas quando quiser incluir todos os resultados encontrados.",
      "Clique em Salvar selecionadas e acompanhe os downloads no navegador. Os arquivos são organizados na pasta FULL_IMAGE_SAVER."
    ],
    "permissions": [
      ["downloads", "Inicia o download dos arquivos de imagem selecionados e define a pasta de destino sugerida."],
      ["activeTab", "Permite consultar a aba atual quando o usuário abre o popup da extensão."],
      ["Acesso a sites (<all_urls>)", "Permite que o content script examine elementos de imagem e links na página aberta em diferentes domínios. Esse acesso é necessário para a função principal de localizar imagens em sites variados."]
    ],
    "privacy": "A extensão examina localmente a estrutura da página para localizar URLs de imagens e mostra os resultados no popup. Os endereços selecionados são enviados à API de downloads do próprio navegador para baixar os arquivos diretamente das origens. Não há conta, analytics ou servidor da LukiVision recebendo a lista de imagens. A lista temporária é mantida na interface enquanto o popup está aberto.",
    "limits": [
      "A extensão procura imagens HTTP/HTTPS em elementos img/source, atributos conhecidos de lazy-load, srcset, links de arquivos e URLs em estilos inline.",
      "Imagens em blob:, data:, canvas, Shadow DOM fechado, conteúdo protegido ou mecanismos proprietários podem não ser detectadas ou baixadas.",
      "A leitura de CSS considera URLs presentes em atributos style inline; imagens definidas apenas em folhas CSS externas podem não aparecer.",
      "O modo de rolagem tenta revelar conteúdo lazy-load, mas páginas infinitas ou que exigem cliques/interações podem precisar de rolagem ou carregamento manual.",
      "A disponibilidade do arquivo depende das permissões e respostas do site de origem; a extensão não contorna login, proteção ou restrições de acesso."
    ],
    "trouble": [
      "Se a lista estiver vazia, recarregue a página e tente Escanear página novamente.",
      "Se o site carregar imagens apenas durante a rolagem, use Rolar e escanear e aguarde o percurso terminar.",
      "Se uma miniatura não carregar, o site pode bloquear a leitura ou o endereço pode ter expirado; tente abrir a imagem no próprio site.",
      "Se um arquivo não for salvo, confira a lista de downloads do navegador e as permissões de download.",
      "Se a página usar canvas, blob ou um visualizador protegido, a imagem pode não estar disponível para captura por esta extensão."
    ],
    "faq": [
      ["A extensão salva absolutamente todas as imagens de qualquer site?", "Não. Ela reúne imagens detectáveis no DOM, em atributos conhecidos, links diretos e estilos inline. Canvas, blob, data, CSS externo e conteúdo protegido podem não ser acessíveis."],
      ["Para que serve Rolar e escanear?", "O recurso percorre a página para revelar imagens que só são carregadas quando o usuário chega perto delas, como em algumas galerias e páginas com lazy-load."],
      ["Onde ficam os arquivos?", "Os downloads são enviados à pasta FULL_IMAGE_SAVER dentro do diretório de downloads configurado no navegador, respeitando as preferências do navegador."],
      ["As imagens são enviadas para um servidor da LukiVision?", "Não. A extensão envia as URLs selecionadas à API de downloads do navegador, que busca os arquivos diretamente nos sites de origem."]
    ],
    "donation": true,
    "storeRisk": "A permissão <all_urls> e o content script em todas as páginas precisam ser justificados pela função central de localizar imagens em diferentes sites. A listagem deve explicar quais elementos e atributos são examinados e deixar claro que a extensão não contorna login, proteção ou restrições de acesso."
  },

  "myfarmvision": {
    "name": "MyFarmVision",
    "version": "0.11.1",
    "versionLabel": "Commercial 0.11.1",
    "category": "Automação · Agricultura",
    "badge": "Auto Farmer",
    "image": "assets/products/myfarmvision.svg",
    "summary": "Supervisor automático para cuidar das plantações, missões, animais e árvores frutíferas em todas as ilhas do MyFarmVille.",
    "what": "O MyFarmVision utiliza um Supervisor que reconhece as tarefas disponíveis no jogo, lê missões e inventário, planeja o trabalho entre ilhas e executa ações agrícolas e de cuidado. O trabalhador realiza arar, plantar, regar, colher, alimentar animais, coletar produtos e colher frutas de árvores quando o jogo oferece as ações e os recursos necessários. A versão comercial adiciona ativação por chave, vínculo criptográfico a um perfil de PC Windows e revogação controlada para transferência.",
    "use": [
      "Baixe o pacote completo pelo site LukiVision Labs e extraia em uma pasta permanente.",
      "Execute o instalador do componente nativo Windows incluído no pacote.",
      "Carregue a extensão no Chrome ou Edge e abra https://myfarmville.fun/play.",
      "Abra o menu MyFarmVision, informe a chave recebida por e-mail e clique em Ativar.",
      "Após a ativação, abra o painel do Supervisor, confira o estado reconhecido e ligue o Auto Farmer.",
      "Para trocar de computador, use Revogar vínculo deste PC no menu da extensão antes de ativar a mesma chave no novo PC."
    ],
    "permissions": [
      ["storage", "Guarda preferências, estado de execução e a chave de licença protegida localmente."],
      ["activeTab", "Permite controlar e consultar a aba ativa do MyFarmVille a partir do popup."],
      ["downloads", "Permite exportar os logs de execução solicitados pelo usuário."],
      ["alarms", "Ajuda a recuperar temporizadores quando o navegador limita temporariamente a aba em segundo plano."],
      ["nativeMessaging", "Conecta ao componente nativo Windows para obter a chave pública e assinar desafios; a chave privada ECDSA não exportável permanece no TPM quando disponível ou no Windows CNG Software KSP."],
      ["https://myfarmville.fun/*", "Permite reconhecer a interface do jogo e executar as ações do Supervisor no MyFarmVille."],
      ["Cloudflare Workers API", "Permite criar pedidos, acompanhar a confirmação Solana e validar/ativar/revogar a licença."]
    ],
    "privacy": "O motor de jogo opera na página do MyFarmVille. Para licenciamento, o servidor recebe a chave de acesso, o identificador público criptográfico do dispositivo, desafios assinados e dados mínimos do pedido (e-mail, ativo, valor e assinatura da transação). A chave privada do dispositivo não é enviada ao servidor. O componente Windows usa uma chave ECDSA P-256 não exportável no TPM quando disponível, com fallback ao Windows CNG Software KSP; não coleta serial de disco, placa-mãe ou endereço MAC. Os dados de pagamento são verificados na blockchain Solana.",
    "limits": [
      "A versão comercial inicial é destinada a Chrome e Edge no Windows; exige instalar o Native Messaging Host.",
      "É necessária conexão com a internet para validar, ativar ou revogar a licença; o Auto Farmer falha fechado quando não consegue validar.",
      "A licença é de pagamento único de US$ 5 e acesso permanente, com uma ativação simultânea por perfil Windows/PC.",
      "A transferência exige revogar o vínculo no computador atual. Se o PC antigo for perdido ou o perfil Windows for removido, o suporte administrativo precisará fazer a desvinculação após verificar a compra.",
      "A compatibilidade das ações depende da interface, regras, recursos e disponibilidade do próprio MyFarmVille.",
      "Ofuscação dificulta leitura casual, mas não impede absolutamente inspeção ou modificação local do JavaScript."
    ],
    "trouble": [
      "Se o popup informar que o componente nativo não está disponível, execute INSTALL_NATIVE_HOST.ps1 e reinicie o navegador.",
      "Se a chave não ativar, confira a digitação e a conexão com o servidor de licenças.",
      "Se a licença indicar outro PC, revogue o vínculo no computador anteriormente ativado.",
      "Se o Auto Farmer não ligar, confira primeiro o status da licença e depois a conexão do motor com myfarmville.fun/play.",
      "Se o jogo mudar a interface, baixe o log completo e envie ao suporte."
    ],
    "faq": [
      ["Quanto custa?", "US$ 5,00 em pagamento único, via SOL ou USDC na rede Solana. Não há mensalidade ou renovação."],
      ["Por quanto tempo funciona?", "A licença é permanente e não expira, sujeita à manutenção do produto e às regras de uso."],
      ["Em quantos computadores posso usar?", "Uma ativação simultânea por PC/perfil Windows. Para mudar, revogue o vínculo no computador atual e ative no novo."],
      ["Como recebo a chave?", "Após a confirmação finalizada do pagamento na Solana, a chave aparece na página do pedido e é enviada automaticamente ao e-mail quando o remetente transacional estiver configurado."],
      ["A extensão envia minha chave privada ou HWID?", "Não. A chave privada ECDSA não exportável fica no Windows CNG, usando TPM quando disponível e Software KSP como fallback; o servidor recebe apenas a chave pública e assinaturas de desafios. Não coletamos serial de hardware."],
      ["Funciona sem internet?", "A primeira versão precisa de internet para validar a licença e renova a autorização periodicamente."]
    ],
    "donation": false,
    "checkout": true,
    "priceUsd": 5,
    "paymentAssets": ["SOL", "USDC"],
    "wallet": "GKKaA6o3riE67Bk9RsegenEW6TdjcTLQ5NZXbuCqVRCF"
  },
};

function storeSearchUrls(product){
 const q=encodeURIComponent(product.name);
 return {chrome:`https://chromewebstore.google.com/search/${q}`,firefox:`https://addons.mozilla.org/firefox/search/?q=${q}`};
}
