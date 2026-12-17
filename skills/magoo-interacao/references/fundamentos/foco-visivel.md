# Foco visível

Marcelo Sales · Magoo 1.9.0 · https://magoo.cc/pt-br/fundamentos/foco-visivel.html

Como identificar o elemento que recebe o foco durante a navegação por teclado.

## Visão geral

<!-- id: foco-visivel.overview.1 -->
### Onde estou na interface?

<!-- id: foco-visivel.overview.2 -->
Ao usar `Tab` para percorrer uma página, você precisa saber qual controle receberá a próxima ação. Um contorno, uma mudança de fundo ou uma combinação de sinais pode indicar essa posição.

<!-- id: foco-visivel.overview.3 -->
Sem essa indicação, uma pessoa pode ativar o botão errado, perder o campo em edição ou repetir uma sequência inteira para se localizar.

<!-- id: foco-visivel.overview.4 -->
### Quem se beneficia?

<!-- id: foco-visivel.overview.5 -->
Pessoas com baixa visão, deficiência motora ou cognitiva, quem usa ampliação de tela, acionadores, teclado por preferência ou necessidade e quem combina visão e leitor de telas.

<!-- id: foco-visivel.overview.6 -->
### Quando aplicar?

<!-- id: foco-visivel.overview.7 -->
Planeje uma indicação para cada elemento operável por teclado, nativo ou personalizado. Se o sistema mover o foco após uma ação, torne o destino perceptível.

<!-- id: foco-visivel.overview.8 -->
Textos estáticos, imagens decorativas, contagens e ícones informativos dispensam paradas próprias. Em um botão com ícone e contagem, destaque o botão inteiro.

<!-- id: foco-visivel.overview.9 -->
### Experimente na aba Design de interação

<!-- id: foco-visivel.overview.10 -->
Compare o indicador em quatro exemplos funcionais. Observe o que muda ao mover o foco e o que permanece após sair de um controle.

## Design de interação

<!-- id: foco-visivel.design.1 -->
### Guia rápido para designers

<!-- id: foco-visivel.design.2 -->
Adaptação para o desenho de interfaces. Represente o estado padrão e o foco nas superfícies previstas, incluindo temas claros e escuros. Registre cor, espessura, distância, exceções e situações de recorte.

<!-- id: foco-visivel.design.3 -->
#### Estados que podem coexistir

<!-- id: foco-visivel.design.4 -->
- Ao passar o ponteiro ou pressionar o controle, preserve a indicação do foco de teclado.

<!-- id: foco-visivel.design.5 -->
- Diferencie foco, seleção e marcação. Uma opção pode continuar marcada após o foco sair.

<!-- id: foco-visivel.design.6 -->
- Mantenha o erro e o estado expandido identificáveis quando o controle receber foco.

<!-- id: foco-visivel.design.7 -->
- Um campo somente para leitura pode receber foco. Um controle nativo desabilitado normalmente fica fora da sequência de teclado.

<!-- id: foco-visivel.design.8 -->
### Exemplos funcionais

<!-- id: foco-visivel.design.9 -->
Use `Tab` e `Shift + Tab` para percorrer os exemplos. Compare o mesmo controle com e sem foco e passe o ponteiro sobre ele sem clicar.

<!-- id: foco-visivel.design.10 -->
#### 1. Botão e ponteiro

<!-- id: foco-visivel.design.11 -->
Ative o botão com `Enter` ou `Espaço` e observe se ainda consegue localizar o foco após a mudança de estado.

<!-- id: foco-visivel.design.13 -->
#### 2. Campo com erro

<!-- id: foco-visivel.design.14 -->
Compare a borda de erro com o contorno de foco. Digite um nome e depois apague o conteúdo para rever a mensagem.

<!-- id: foco-visivel.design.16 -->
#### 3. Abas com ativação manual

<!-- id: foco-visivel.design.17 -->
Use as `setas horizontais` para mover o foco sem trocar o conteúdo. Pressione `Enter` ou `Espaço` para selecionar. Saia com `Tab`.

<!-- id: foco-visivel.design.19 -->
#### 4. Superfícies diferentes

<!-- id: foco-visivel.design.20 -->
Compare o contorno duplo sobre fundos claro, escuro, colorido, com imagem e com gradiente. Ative cada botão para marcar a superfície.

<!-- id: foco-visivel.design.22 -->
### Revise o desenho

<!-- id: foco-visivel.design.23 -->
Há espaço para o contorno? Ele continua perceptível sobre todas as superfícies, com ampliação, em elementos próximos e quando um controle recebe foco e apresenta erro ao mesmo tempo?

## Design Tokens

<!-- id: foco-visivel.tokens.1 -->
### Anatomia do indicador

<!-- id: foco-visivel.tokens.2 -->
O contorno envolve o componente. A distância separa os dois limites. A superfície adjacente influencia o contraste percebido.

<!-- id: foco-visivel.tokens.4 -->
### Tokens semânticos sugeridos

<!-- id: foco-visivel.tokens.notice -->
Os valores são exemplos de decisões de design. Avalie cada combinação no contexto de uso. Os nomes são sugestões do Magoo e os tipos seguem o formato DTCG.

- `focus.indicator.color` (color) — Cor principal. Exemplo: #005FCC

- `focus.indicator.width` (dimension) — Espessura do contorno. Exemplo: 2px

- `focus.indicator.offset` (dimension) — Distância até o componente. Exemplo: 2px

- `focus.indicator.style` (strokeStyle) — Estilo do contorno. Exemplo: solid

- `focus.indicator.radius` (dimension) — Raio do indicador. Exemplo: 6px

- `focus.indicator.colorInverse` (color) — Cor para superfícies inversas. Exemplo: #FFFFFF

- `focus.indicator.secondaryColor` (color) — Cor do segundo contorno. Exemplo: #FFFFFF

- `focus.indicator.secondaryWidth` (dimension) — Espessura do segundo contorno. Exemplo: 2px

<!-- id: foco-visivel.tokens.7 -->
### Do valor básico ao componente

<!-- id: foco-visivel.tokens.8 -->
Um token primitivo guarda um valor. O token semântico explica sua finalidade. Crie um token específico do componente apenas quando precisar especializar essa decisão.

- color.blue.700 (#005FCC) → focus.indicator.color → button.focus.color

- dimension.2 (2px) → focus.indicator.width → tabs.focus.width

- dimension.2 (2px) → focus.indicator.offset → checkbox.focus.offset

- color.neutral.0 (#FFFFFF) → focus.indicator.colorInverse → input.focus.colorInverse

<!-- id: foco-visivel.tokens.10 -->
### Estratégias de apresentação

<!-- id: foco-visivel.tokens.11 -->
- Um contorno externo preserva o espaço interno. Um contorno interno exige atenção à área visível.

<!-- id: foco-visivel.tokens.12 -->
- Um contorno duplo pode ajudar em fundos variados. Verifique as duas cores e a área efetivamente perceptível.

<!-- id: foco-visivel.tokens.13 -->
- Mudanças de borda podem deslocar o layout. Uma mudança de fundo precisa se distinguir dos estados de seleção e erro.

<!-- id: foco-visivel.tokens.14 -->
- Preserve o indicador nativo quando ele for adequado ao contexto.

<!-- id: foco-visivel.tokens.15 -->
### Regras de comportamento do Magoo

<!-- id: foco-visivel.tokens.16 -->
Estas orientações complementam os tokens e não são tipos do DTCG.

- focus.visibility — Identifique o controle que receberá a ação.

- focus.persistence — Mantenha a indicação enquanto o foco de teclado permanecer no elemento.

- focus.clipping — Evite recortar o indicador.

- focus.obscuration — Mantenha o controle livre de sobreposições.

- focus.stateCombination — Preserve os estados simultâneos.

- focus.forcedColors — Preserve a indicação em modos de cores forçadas.

## Gherkin

<!-- id: foco-visivel.acceptance-criteria.1 -->
Na metodologia BDD, descreva o contexto, a ação e os resultados observáveis em cada modalidade.

<!-- id: foco-visivel.acceptance-criteria.2 -->
### Cenário: Identificar o elemento com foco

<!-- id: foco-visivel.acceptance-criteria.3 -->
#### Navegação por teclado

<!-- id: foco-visivel.acceptance-criteria.4 -->
1. DADO que há vários controles na página

<!-- id: foco-visivel.acceptance-criteria.5 -->
1. QUANDO uso `Tab` para avançar

<!-- id: foco-visivel.acceptance-criteria.6 -->
1. ENTÃO VEJO o indicador acompanhar cada controle e permanecer até a próxima mudança de foco

<!-- id: foco-visivel.acceptance-criteria.7 -->
1. QUANDO uso `Shift + Tab` para voltar

<!-- id: foco-visivel.acceptance-criteria.8 -->
1. ENTÃO VEJO o indicador acompanhar o percurso inverso

<!-- id: foco-visivel.acceptance-criteria.9 -->
#### Leitor de telas para desktop

<!-- id: foco-visivel.acceptance-criteria.10 -->
1. DADO que uso leitor de telas e teclado

<!-- id: foco-visivel.acceptance-criteria.11 -->
1. QUANDO uso `Tab` para chegar a um controle

<!-- id: foco-visivel.acceptance-criteria.12 -->
1. ENTÃO OUÇO o nome, a função e o estado aplicável

<!-- id: foco-visivel.acceptance-criteria.13 -->
1. E VEJO o indicador no mesmo controle

<!-- id: foco-visivel.acceptance-criteria.14 -->
#### Leitor de telas para dispositivos móveis

<!-- id: foco-visivel.acceptance-criteria.15 -->
1. DADO que uso um leitor de telas com o indicador visual de acessibilidade habilitado

<!-- id: foco-visivel.acceptance-criteria.16 -->
1. QUANDO uso o gesto de `deslizar um dedo para a direita` para avançar

<!-- id: foco-visivel.acceptance-criteria.17 -->
1. ENTÃO OUÇO o próximo elemento e VEJO o indicador da plataforma acompanhá-lo

<!-- id: foco-visivel.acceptance-criteria.18 -->
O foco de acessibilidade pode diferir do foco de teclado. Repita a navegação com teclado físico para avaliar o segundo.

<!-- id: foco-visivel.acceptance-criteria.19 -->
#### Cenário: Diferenciar foco e seleção

<!-- id: foco-visivel.acceptance-criteria.20 -->
1. DADO que a primeira aba está selecionada em um conjunto horizontal com ativação manual

<!-- id: foco-visivel.acceptance-criteria.21 -->
1. QUANDO uso a `Seta para a direita`

<!-- id: foco-visivel.acceptance-criteria.22 -->
1. ENTÃO VEJO foco na segunda aba e seleção na primeira

<!-- id: foco-visivel.acceptance-criteria.23 -->
1. QUANDO pressiono `Enter`

<!-- id: foco-visivel.acceptance-criteria.24 -->
1. ENTÃO VEJO a segunda aba selecionada e o painel correspondente

<!-- id: foco-visivel.acceptance-criteria.25 -->
#### Cenário: Preservar o erro

<!-- id: foco-visivel.acceptance-criteria.26 -->
1. DADO que um campo apresenta erro

<!-- id: foco-visivel.acceptance-criteria.27 -->
1. QUANDO uso `Tab` para acessar o campo

<!-- id: foco-visivel.acceptance-criteria.28 -->
1. ENTÃO VEJO o foco, a mensagem e a orientação para corrigir o erro

<!-- id: foco-visivel.acceptance-criteria.29 -->
#### Cenário: Navegar entre elementos fixos (meta AAA)

<!-- id: foco-visivel.acceptance-criteria.30 -->
1. DADO que há um cabeçalho e um rodapé fixos

<!-- id: foco-visivel.acceptance-criteria.31 -->
1. QUANDO avanço ou volto com `Tab` ou `Shift + Tab`

<!-- id: foco-visivel.acceptance-criteria.32 -->
1. ENTÃO VEJO o controle inteiro e a indicação de foco sem sobreposição

## Pontos de atenção

<!-- id: foco-visivel.considerations.1 -->
### Foco, ponteiro e seleção

<!-- id: foco-visivel.considerations.2 -->
O foco é a posição atual da interação. A seleção representa uma escolha que pode persistir. Evite que o ponteiro apague o foco de teclado ou que uma borda de erro seja a única indicação dos dois estados.

<!-- id: foco-visivel.considerations.3 -->
### Contraste, recortes e sobreposições

<!-- id: foco-visivel.considerations.4 -->
Compare o indicador às cores adjacentes. Para avaliar a aparência no nível AAA, compare também os mesmos pixels antes e depois do foco.

<!-- id: foco-visivel.considerations.5 -->
Examine carrosséis, tabelas, cartões e cantos arredondados com recorte. Teste cabeçalhos, rodapés, banners de cookies, mensagens flutuantes, painéis e teclado virtual em telas estreitas.

<!-- id: foco-visivel.considerations.6 -->
### Na implementação

<!-- id: foco-visivel.considerations.7 -->
- `:focus` identifica o elemento focado. Com `:focus-visible` o navegador considera quando apresentar a indicação, inclusive em campos de edição acionados pelo ponteiro.

<!-- id: foco-visivel.considerations.8 -->
- Preserve o `outline` ou forneça uma alternativa perceptível. Sombras com `box-shadow` podem desaparecer em cores forçadas.

<!-- id: foco-visivel.considerations.9 -->
- Confira recortes com `overflow: hidden` e `overflow: clip`. Avalie `scroll-padding` e `scroll-margin` para reservar espaço diante de barras fixas.

<!-- id: foco-visivel.considerations.10 -->
- Evite deslocar o layout ao receber foco. Teste diferentes navegadores, sistemas operacionais, ampliação e cores forçadas.

<!-- id: foco-visivel.considerations.11 -->
### Evidências esperadas

<!-- id: foco-visivel.considerations.12 -->
- No desenho, compare estados, espessura, afastamento e contraste previsto.

<!-- id: foco-visivel.considerations.13 -->
- Na documentação, registre a sequência esperada, as variantes e o comportamento em superfícies diferentes.

<!-- id: foco-visivel.considerations.14 -->
- Na implementação, percorra o fluxo nos dois sentidos. Verifique ordem real, recortes, rolagem e compatibilidade com tecnologias assistivas.

## Componentes relacionados

<!-- id: foco-visivel.related.1 -->
A relação direta envolve o próprio controle. A condicional depende da variante ou das ações disponíveis. A contextual descreve como o entorno afeta o foco.

- Abas (abas, direct) — Diferencie o foco da seleção nas abas com ativação manual. [foco-visivel.abas, abas.interaction-design.26]

- Accordion (accordion, direct) — Destaque o cabeçalho acionável mesmo quando o painel estiver aberto. [foco-visivel.accordion, accordion.interaction-design.26]

- Detalhes e Mais informações (detalhes-mais-informacoes, direct) — Mantenha o acionador identificável ao revelar ou ocultar detalhes. [foco-visivel.detalhes-mais-informacoes, detalhes-mais-informacoes.interaction-design.26]

- Modal (modal, contextual) — Mostre o foco dentro da janela e no destino de retorno ao fechar. [foco-visivel.modal, modal.interaction-design.31]

- Tooltip e Popover (tooltip-popover, conditional) — Preserve o foco visível no acionador e nos controles do popover, quando existirem. [foco-visivel.tooltip-popover, tooltip-popover.interaction-methods.19]

- Listas (listas, conditional) — Destaque os controles dos itens sem criar paradas nos textos estáticos. [foco-visivel.listas, listas.interaction-design.26]

- Tabelas (tabelas, conditional) — Identifique links, ações de linha e controles de ordenação. [foco-visivel.tabelas, tabelas.interaction-design.27]

- Títulos (Cabeçalhos) (titulos, conditional) — Destaque controles dentro do título. Se o título receber foco após uma mudança de contexto, torne o destino perceptível. [foco-visivel.titulos, titulos.interaction-design.26]

- Botão (botao, direct) — Mostre qual botão será acionado mesmo com o ponteiro sobre ele. [foco-visivel.botao, botao.interaction-methods.16]

- Checkbox (checkbox, direct) — Preserve a marca de seleção ao destacar a caixa com foco. [foco-visivel.checkbox, checkbox.interaction-design.26]

- Radio Button (radio-button, direct) — Diferencie a opção com foco da indicação de escolha. [foco-visivel.radio-button, radio-button.acceptance-criteria.12]

- Select (Combo) (select, direct) — Identifique o campo fechado e a opção ativa na lista aberta. [foco-visivel.select, select.interaction-design.26]

- Slider (slider, direct) — Mostre qual marcador pode ser ajustado, especialmente em intervalos. [foco-visivel.slider, slider.interaction-design.26]

- Switch (switch, direct) — Mostre o foco sem ocultar o estado ligado ou desligado. [foco-visivel.switch, switch.designer-guide.6]

- Alertas (alertas, conditional) — Destaque links e botões sem deslocar o foco para uma mensagem informativa. [foco-visivel.alertas, alertas.interaction-design.27]

- Dialogs (dialogs, contextual) — Deixe evidente onde a interação começa e qual ação receberá o comando. [foco-visivel.dialogs, dialogs.interaction-design.26]

- Toasts (toasts, conditional) — Destaque ações disponíveis e evite encobrir o controle em uso. [foco-visivel.toasts, toasts.interaction-design.26]

- Breadcrumb (breadcrumb, direct) — Evidencie os links sem confundir o foco com a página atual. [foco-visivel.breadcrumb, breadcrumb.interaction-methods.17]

- Carrossel (carrossel, direct) — Evite cortar o contorno dos controles nas bordas dos slides. [foco-visivel.carrossel, carrossel.interaction-design.39]

- Drag'n'Drop (drag-drop, conditional) — Destaque o item manipulável e os controles alternativos ao arraste. [foco-visivel.drag-drop, drag-drop.interaction-methods.18]

- Links (links, direct) — Identifique o link que será aberto, inclusive quando ocupar várias linhas. [foco-visivel.links, links.designer-guide.6]

- Menu (menu, direct) — Acompanhe visualmente o percurso entre itens e submenus. [foco-visivel.menu, menu.designer-guide.6]

- Paginação (paginacao, direct) — Diferencie o destino com foco da página atual antes e depois da mudança. [foco-visivel.paginacao, paginacao.interaction-design.41]

- Input "text" (input-text, direct) — Identifique o campo em edição mesmo quando já estiver preenchido. [foco-visivel.input-text, input-text.designer-guide.6]

- Input "email" (input-email, direct) — Preserve o indicador quando houver erro no endereço informado. [foco-visivel.input-email, input-email.block.11]

- Input "search" (input-search, direct) — Diferencie o campo e as ações de buscar e limpar. [foco-visivel.input-search, input-search.block.11]

- Input "password" (input-password, direct) — Diferencie o campo do botão que exibe ou oculta a senha. [foco-visivel.input-password, input-password.designer-guide.6]

- Validação de formulários (validacao-formularios, contextual) — Ao direcionar o foco ao resumo ou ao campo inválido, preserve a mensagem de erro. [foco-visivel.validacao-formularios, validacao-formularios.block.19]

- Tabbar (tabbar, direct) — Diferencie o destino atual do item com foco e evite encobrir controles com a barra. [foco-visivel.tabbar, tabbar.block.20]

- Upload de arquivos (upload-arquivos, direct) — Evidencie as ações de selecionar, enviar e remover arquivos. [foco-visivel.upload-arquivos, upload-arquivos.gherkin-standard.15]

- Autocomplete (autocomplete, direct) — Quando o foco permanecer no campo, destaque separadamente a sugestão ativa. [foco-visivel.autocomplete, autocomplete.gherkin-standard.15]

- Datas e intervalos (datas-intervalos, direct) — Diferencie o dia em foco, a data atual e o intervalo escolhido. [foco-visivel.datas-intervalos, datas-intervalos.gherkin-standard.15]

- Carregamento e progresso (carregamento-progresso, conditional) — Preserve o foco na tarefa e destaque ações como cancelar ou tentar novamente. [foco-visivel.carregamento-progresso, carregamento-progresso.designer-guide.7]

- Cards (cards, conditional) — Diferencie a ação principal do cartão das ações internas independentes. [foco-visivel.cards, cards.21]

- Indicador de etapas (indicador-etapas, conditional) — Diferencie a etapa atual das etapas acionáveis. Evite paradas em segmentos informativos. [foco-visivel.indicador-etapas, indicador-etapas.gherkin-standard.15]

- Regiões da página (regioes-pagina, contextual) — Evite que regiões fixas escondam o controle com foco em telas menores. [foco-visivel.regioes-pagina, regioes-pagina.block.31]

- Layout e ordem do conteúdo (layout-ordem-conteudo, contextual) — Preserve a localização visual do foco ao reorganizar colunas e ampliar a tela. [foco-visivel.layout-ordem-conteudo, layout-ordem-conteudo.designer-guide.10]

- Textarea (textarea, direct) — Preserve o foco na edição, no erro e na leitura de conteúdo somente para consulta. [foco-visivel.textarea, textarea.18]

- Chips e tags (chips-tags, conditional) — Diferencie seleção e remoção. Após remover um item, mostre onde o foco ficou. [foco-visivel.chips-tags, chips-tags.designer-guide.5]

- Estados vazios (estados-vazios, conditional) — Destaque ações para iniciar uma tarefa ou limpar filtros, sem focar a ilustração. [foco-visivel.estados-vazios, estados-vazios.designer-guide.7]

- Badge e indicador de status (badge-status, conditional) — Mantenha o foco no controle associado. Uma contagem estática não precisa de uma parada própria. [foco-visivel.badge-status, badge-status.designer-guide.11]

## Referências

<!-- id: foco-visivel.references.1 -->
Consulte as referências de Foco visível para avaliar os requisitos aplicáveis e suas exceções.

<!-- id: foco-visivel.references.course -->
**Importante:** A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: foco-visivel.references.disclaimer -->
**Isenção de responsabilidade:** Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: foco-visivel.references.2 -->
### WCAG 2.2

- [1.4.11 · AA · Contraste não textual — 3:1 em relação às cores adjacentes para a informação visual necessária à identificação do estado, quando aplicável.](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

- [2.4.7 · AA · Foco visível — disponibilize uma modalidade de operação por teclado com indicador visível.](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

- [2.4.11 · AA · Foco não obscurecido (mínimo) — conteúdo criado pelo autor não pode ocultar totalmente o componente com foco.](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

- [2.4.12 · AAA · Foco não obscurecido (aprimorado) — nenhuma parte do componente pode ficar oculta por conteúdo criado pelo autor.](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced.html)

- [2.4.13 · AAA · Aparência do foco — avalie a área mínima e o contraste de 3:1 entre os mesmos pixels com e sem foco.](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)

<!-- id: foco-visivel.references.4 -->
### O contorno precisa ter exatamente 2 pixels?

<!-- id: foco-visivel.references.5 -->
Não. O nível AA não determina uma espessura universal. No critério 2.4.13, a área que alcança o contraste exigido deve ser ao menos equivalente à de um perímetro de 2 pixels CSS do componente ou subcomponente sem foco, ressalvadas as exceções. Um contorno externo contínuo é uma das soluções.

<!-- id: foco-visivel.references.6 -->
### Referências complementares

- [W3C — Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)

- [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/)

- [MDN — :focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)

- [MDN — :focus](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus)

- [MDN — @media/forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)
