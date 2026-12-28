# Padrão Rede Cristã

Documento do padrão visual e de comportamento da Rede Cristã, decidido pelo
David. **Leia antes de mexer em qualquer tela de jogo.** Cada item diz
**o quê**, **onde** aplicar e **por quê**. Esboço mostrado ao David é sempre
fiel ao que vai subir: mesma arte, proporção, botões e elementos.

**Referência do padrão certo: OvelhaDoku** (`jogo-ovelhadoku.js`) — layout
celular em pé, regras visuais sempre visíveis, poderes redondos embaixo,
pause no Menu Cristão, vitória enxuta. Ao caprichar outro jogo, compare com
ele e não quebre o que já está certo nele.

## Regras gerais do David

- **Analisar e reaproveitar primeiro**: código e artes já geradas antes de
  criar algo novo; criar só o caminho que falta (ex.: um botão ligando no
  que já existe).
- **Não remover design** de nenhuma aba fora do pedido. Fluidez só por
  baixo dos panos, sem mudar visual nem mecânica.
- **Segurar e subir junto**: mudanças ficam locais; publicar só quando o
  David mandar, numa atualização só (ele aprova a permissão do GitHub).
- **Nada forçado**: plataforma leve no A12; jogo só baixa se a pessoa tocar
  em **Baixar jogo**, pra jogar offline. Nada baixa sozinho.
- **Sem emojis** nas intros, lobby, menu e telas novas. Sem alertas nativos
  com OK: aviso dentro da tela; botão desabilitado quando vazio/inválido.
- **Só primeiro nome, padrão sempre**: mesa, partida, chat, avisos e final
  mostram só o primeiro nome, uma linha. Nome completo só em denúncia,
  `title` e aria-label (onde precisa identificar).

## Layout de tela (celular em pé primeiro)

- Modelo **celular em pé**; PC é adaptação proporcional, nunca arte de
  celular esticada (intro do PC tem arte larga própria).
- Conteúdo **mais alto na tela**, topo aproveitado, textos secundários
  pequenos, botões alinhados, nada desnecessário nem repetido.
- Nada estoura a largura: sem rolagem horizontal residual; grades com
  `minmax/1fr`, última fileira incompleta centralizada, lacunas/cartas
  encolhem conforme a quantidade em vez de cortar.
- **Caixa de texto no limite de baixo** sempre que houver caixa de texto,
  acompanhando o teclado (`visualViewport`): campo visível, conteúdo
  principal (lousa, temas, cartas) nunca espremido nem escondido.
- Tema de cada jogo é **leve, só no fundo** (gradiente nas cores da intro,
  sem imagem nova, blur ou partícula), pra ficar fluido no A12.

## Intro dos jogos

- **Jogo rápido/solo** (OvelhaDoku, Casais da Arca): arte temática vertical
  3:4 ocupando a largura, slogan dentro da arte, só **Jogar/Continuar**
  embaixo. Sem sala, sem selo Novo, sem tarjeta de nível/pontos.
- **Jogo de sala** (Infiltrado, Desenho, Stop, Uno, Salve a Ovelha e De
  dois em dois): arte temática larga no topo com referência do tema,
  tarjeta de jogadores alinhada, **2 salas padrão (Belém e Nazaré)**,
  **Salas / Criar sala / Jogar**. Entrar dentro das salas, texto
  centralizado; com gente, só "N dentro" curto.
- Entrada **sempre pela intro** (exceto convite aceito): nenhum jogo entra
  direto na mesa, nenhuma etapa anterior pisca, intro abre na hora sem
  esperar rede. Salão de Jogos também passa pela intro com a sala
  escolhida ("Entrar na sala").

## Sala / lobby e mesa

- **Mesa redonda padrão**, proporcional à tela: painel quadrado
  `min(100%,420px)`, mesa central de 54% com ícone do jogo + "SALA",
  **só as cadeiras da sala** (4 mostra 4, 8 mostra 8, 10 mostra 10).
- **Sentar automático** ao conectar (anfitrião, convidado, Belém/Nazaré);
  tocar lugar vazio troca; tocar no próprio levanta e não senta sozinho.
- Salas criadas são **públicas, sem código**; opção de **trancar com
  senha** (cadeado aberto/fechado + "Sala pública/trancada"; tirar senha é
  lixeira pequena desenhada). Convite de amigo entra direto.
- **Quantos jogadores**: título escrito uma vez, só **esferas com número**,
  sempre alinhadas — 4 em 4 até 8; sala de 10: `1 2 3 4 5 / 6 7 8 9 10`;
  escolhida dourada. Tocar muda o tamanho na hora e realoca quem ficou
  fora; só barra se houver mais gente sentada que o número, com aviso.
- Convidar amigos e Trancar menores e finos; janela de convidar
  centralizada e alinhada. Lobby **rola na vertical até o fim** (mesa,
  esferas, bots, chat), sem rolar de lado. Chat da sala embaixo, microfone
  só no Menu Cristão (não na caixa de texto).
- Aba Jogos limpa: carrosséis **Arcade** (7 funcionando, Stop
  incluído) e **Em manutenção** (7 de joystick: capa/intro ficam,
  Jogar vira "Em manutenção", Baixar visível desabilitado), Salão de Jogos
  recolhido por padrão, capa
  lateral só centraliza (nunca abre), sem linha/letrinhas/pontos no topo.

## Pause / Menu Cristão (não pode bugar em nenhuma situação)

- Nome do padrão: **Menu Cristão**, em todo jogo. Painel azul-marinho tema
  único da rede, sem colorido, itens alinhados em lista com ícone
  desenhado, **só Continuar dourado** em destaque, Sair discreto.
- Ordem padrão: **Continuar → Regras → Microfone da sala (sala) → Louvor
  → Salvar → Avise o criador → Sair**. Extra só do jogo (Baralho no Uno,
  Chat no Salve). Sem Fechar/voltar duplicado: sair pelo menu.
- Botão padrão: **esfera branca com três pontinhos ⋮ no canto superior
  direito**, igual em intro, lobby, partida, final e chat — **sempre
  visível**, inclusive com teclado aberto e rolando o lobby (fixo no
  canto). Nos solos, pause no canto superior direito do HUD.
- Abrir/fechar **recentra sempre**: sem deslocamento, corte ou rolagem
  horizontal residual, no quadro seguinte ao toque também
  (`recentrarTelaJogo` + `requestAnimationFrame`).
- Painel **centralizado e dentro da tela**, acompanhando o teclado
  (`visualViewport` no fundo do painel): caixa com `max-height:100%` e
  rolagem interna; Continuar/Sair nunca atrás do teclado nem fora da tela.
- Pausa sem texto de regras no painel: regras só no item **Regras**
  (painel próprio com Voltar). Informação curta no topo: Menu, jogo,
  fase/nível e placar curto.

## Partida e final

- Sequência padrão enxuta: intro curta da fase, vitória curta; narrativa
  e versículo **uma vez só**, sem repetir nas duas telas.
- Vitória enxuta: só **Próxima/Próximo e Sair** (destaque dourado + Sair
  discreto), sem faixa de placar detalhada, versículo uma vez com Abrir
  na Bíblia quando houver.
- Vez indicada com **círculo/anel em volta da foto** (Infiltrado) ou luz
  em quem está na vez (Uno: JESUS! em 5s, descartar em 10s, sem explicar
  cada carta). Empate no Infiltrado: rodada de desempate só dos empatados
  descrevendo, resto vota entre eles. Na vez da pessoa, o chat já abre.
- Stop: placar só **líder e vice**; tema em balão bem exposto, textos
  secundários pequenos, botões só com texto.
- Desenho: lousa sempre visível e proporcional (maior pra quem desenha,
  menor pra quem assiste), ferramentas compactas embaixo, cores em
  fileira sem órfãs, foto de perfil verdadeira da conta local.
- OvelhaDoku (referência): faixa de **regras visuais sempre visível**
  (1 ovelha por cor / por linha e coluna / não se tocam, mini-grades),
  **X branco grande** preenchendo o quadrado, ovelha grande e visível no
  quadrado, **poderes em botões redondos grandes embaixo** com contador
  no canto. Toque 1x marca X, 2x tenta a ovelha.

## Voltar, progresso e fluidez

- **Sair do app e voltar permanece no jogo**: marcador local do jogo
  aberto; ao reabrir volta pra intro daquele jogo com Continuar/Entrar na
  sala, nunca cai na aba Jogos. Sair de verdade limpa o marcador.
- Pontos/fase/nível e jogo em andamento salvam até offline e sincronizam
  quando a internet volta; partida de sala online não continua offline.
- Abertura leve: scripts de jogo sob demanda (só ao tocar), capas dos
  jogos visíveis ao entrar na aba Jogos, carregamento com limite de tempo
  e erro claro com voltar — **nunca tela branca**. Sem animações infinitas
  decorativas pesadas; respeitar `prefers-reduced-motion`.
- Intro do app: só a arte nova (emblema cruz dourada e pomba), sem
  elemento antigo por cima, sem "CARREGANDO" fantasma, proporcional no
  PC. Ícone novo em todos os lugares; se o Android segurar o antigo,
  reinstalar troca.


## RedeChat

- **Celular**: lista com procura; pressionar a conversa aparece
  **Fixar** (fixada fica no topo, com alfinete). Conversa em tela
  cheia, barra de cima em cor padrão fixa (azul-marinho, não muda
  na edição/tema), seta voltar bem visível e menu ⋮ acompanhando
  a seta. Caixa de texto mais baixa, no limite de baixo da tela
  (safe-area + teclado).
- **Cor por cargo** no nome (lista e cabeçalho): pastor azul,
  pastora rosa, **criador dourado, moderador vermelho**; cargo
  escrito no cabeçalho junto do @. Só primeiro nome na lista e
  no cabeçalho (@ identifica).
- **Foto e áudio de verdade**: foto da câmera/galeria comprimida,
  áudio gravar/cancelar/enviar/ouvir; mídia fora do texto na
  tabela `mensagens_midias` (bloco no fim do `supabase.sql`,
  rodar uma vez no SQL Editor). Sem o bloco, o app avisa que
  falta ligar no banco — nunca finge que enviou.
- **Menu da conversa**: tema, bloquear/desbloquear e apagar
  conversa; na própria mensagem, ⋮ com **Editar** e **Apagar**.
- **PC igual WhatsApp Web**: perfis/conversas à esquerda com
  barra de procurar, sem torre de botões e sem botões/menu no
  topo da lista; conversa à direita com a mesma barra padrão e
  caixa de texto padrão embaixo.

## Checklist obrigatório antes de publicar jogo

Nenhum jogo sobe sem conferir, no código e em simulação de entrada:
intro visível sem etapa anterior, sair da primeira interface,
Jogar/Continuar, Baixar só ao tocar, mesa redonda só com as cadeiras
da sala, sentar automático, pause/Menu Cristão em intro, sala,
partida, final, chat e teclado sem deslocar/cortar/sumir, tamanho
celular em pé, estilo e slogan na arte, só primeiro nome, sair do
app e voltar permanece no jogo/fase, recipiente do jogo nunca
escondido ao montar, snapshot antigo/quebrado nunca congela a tela,
canal de sala criado uma vez só (intro não assina o canal da sala;
"N dentro" vem do diretório de salas) e toda espera de rede com
teto e erro claro com voltar. Jogo que congelar/invisível entra em
manutenção (capa/intro ficam) até passar no checklist inteiro e o
David mandar reativar.

## Onde fica o quê

- `index.html` — núcleo, abas, carrosséis, carregador de jogos, baixar
  offline, marcador de jogo aberto.
- `jogo-*.js` — um arquivo por jogo (IIFE, `iniciarJogoX` +
  `JOGO_X_DADOS`); Arcade: `jogo-memoria.js` (Casais da Arca),
  `jogo-infiltrado.js`, `jogo-ovelhadoku.js`, `jogo-desenho.js`,
  `jogo-stop.js`, `jogo-uno.js`, `jogo-salve.js`; manutenção inclui
  `jogo-arca.js` (De dois em dois, interface de salas).
- `biblia-365.js` — aba Bíblia no tema do esboço nas 3 cores (menininho
  azul, princesinha rosa, dark), diário, prova, certificado e camisa.
- `sw.js` / `manifest.webmanifest` — PWA, cache e ícone.

## Código matriz — por que não estava funcionando (David, 28/12/2026)

A matriz **existia**, mas não estava funcionando porque ela era só
documento: mexia-se no jogo sem reler a matriz, sem simular a entrada
e publicava-se direto. Resultado: jogo invisível 2x, Stop congelado
em 7 atualizações, Uno travado pelo mesmo caminho. A partir daqui a
matriz é **checklist obrigatório antes de publicar qualquer jogo** —
sem passar em todos os itens, não sobe; segura local e junta.

### Checklist obrigatório de publicação de jogo

1. **Entrada visível**: intro abre na hora, visível, sem etapa
   anterior piscando, sem entrar direto na mesa, **nunca tela
   branca/invisível**. Recipiente do jogo nunca escondido ao montar
   (o `hidden`/CSS do pai esconde o filho mesmo `position:fixed`).
2. **Voltar/seta**: seta da intro desenhada em SVG simétrica,
   **centralizada bem no meio do botão** (caractere `‹` renderiza
   torto conforme a fonte), 44px, toque fácil, volta de verdade
   (`aoSair`). Lobby/partida sem voltar duplicado: sair pelo
   **Menu Cristão**; final com Sair/Voltar no padrão.
3. **Pause/Menu Cristão**: ⋮ esfera branca canto superior direito
   **sempre visível** (intro, lobby, partida, final, chat, teclado,
   rolando), abrir/fechar recentra sem deslocar/cortar, painel
   dentro da tela acompanhando o teclado, só Continuar dourado.
4. **Jogar/baixar**: Jogar/Continuar e **Baixar jogo** só ao tocar,
   nada forçado; manutenção = capa/intro ficam, Jogar vira
   "Em manutenção" desabilitado, Baixar visível sem funcionar,
   convite/Salão/marcador/snapshot não entram na sala interditada.
5. **Mesa**: redonda padrão proporcional, só as cadeiras da sala,
   sentar automático, esferas de quantos jogadores alinhadas,
   só primeiro nome, caixa de texto no limite de baixo.
6. **Tela/estilo/slogan**: celular em pé primeiro, arte temática
   com slogan dentro, sem emojis na intro/lobby/menu, tema leve
   só no fundo, nada estoura a largura, conteúdo alto e alinhado.
7. **Canal observador (causa do congelamento)**: observador da
   intro **não pode congelar a entrada**. Se assinar o mesmo canal
   da sala, entrar espera a remoção (`removeChannel` é assíncrono,
   teto 1,5s), `canal.on('broadcast')` sempre protegido com uma
   nova tentativa em canal limpo e erro claro voltando pra intro —
   nunca lobby "Falando/conectando" com toque morto e sem timer.
   Presença/anúncio só fazem `track()` quando algo muda (track
   igual gera sync → redesenho → track: loop que congela).
8. **Snapshot/marcador**: sair do app e voltar permanece no jogo
   (intro com Continuar/Entrar na sala); snapshot antigo/quebrado
   é validado e descartado sem congelar; sair de verdade limpa.
9. **Cache**: jogo baixado antigo nunca manda pra sempre — só o
   cache da versão atual vale, baixado só offline sem cópia atual
   e a rede atualiza a cópia baixada; scripts locais com `?v=`
   da versão pra não misturar arquivo antigo com index novo.
10. **Simulação antes de subir**: entrada simulada de cada jogo
    tocado (intro → Belém/Nazaré → lobby sentado → iniciar →
    partida; solo: intro → partida → pause), incluindo canal já
    assinado, snapshot pendente e sala antiga. `node --check` em
    tudo que foi tocado. Sem simulação, não publica. Teste
    repetível dos 7 Arcade (capa → intro → partida → sair →
    reentrar): `testes/entrada-7-arcade.js` (instruções no topo
    do arquivo). Sair tem que **remover a tela do jogo** e a
    biblioteca voltar com a capa — Desenho/Uno/Salve não
    removiam e a pessoa ficava presa no lobby morto
    (28/12/2026); Infiltrado e os solos já removiam.
11. **Segurar e juntar**: publicar só quando o David mandar, numa
    atualização só, conferindo a `main` antes (outro Muse pode
    ter publicado) e verificando versão/SW depois do merge.

**Referências certas**: OvelhaDoku (solo: regras visuais, layout,
pause, vitória enxuta) e Infiltrado (sala: intro, mesa, primeiro
nome, vez no círculo, chat na vez, desempate, final limpo). Jogo
novo ou correção nasce comparando com os dois.
