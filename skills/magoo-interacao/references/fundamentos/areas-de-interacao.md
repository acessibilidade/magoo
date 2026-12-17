# Áreas de interação

Marcelo Sales · Magoo 1.9.0 · https://magoo.cc/pt-br/fundamentos/areas-de-interacao.html

Como dimensionar e separar alvos para que a pessoa acione o controle pretendido com toque, mouse ou caneta.

## Visão geral

<!-- id: areas-de-interacao.overview.1 -->
### Onde a ação acontece?

<!-- id: areas-de-interacao.overview.2 -->
O alvo inclui toda a região que aceita o acionamento. Um ícone de 16 pixels pode ficar dentro de um botão de 44 pixels. Já o espaço vazio entre dois botões só conta como alvo se realmente responder à ação.

<!-- id: areas-de-interacao.overview.3 -->
### Quem se beneficia?

<!-- id: areas-de-interacao.overview.4 -->
Alvos maiores e separados ajudam quem tem tremores, usa a interface com uma só mão ou encontra dificuldade para apontar com precisão. A proximidade entre excluir e editar aumenta o custo de um engano.

<!-- id: areas-de-interacao.overview.5 -->
### Qual é a medida de referência?

<!-- id: areas-de-interacao.overview.6 -->
Nas WCAG 2.2, o critério 2.5.8 (AA) considera 24 × 24 pixels CSS, com exceções. O critério 2.5.5 (AAA) considera 44 × 44 pixels CSS e tem suas próprias exceções. Escolha a meta de projeto conforme a tarefa e o dispositivo.

## Design de interação

<!-- id: areas-de-interacao.design.1 -->
### Guia rápido para designers

<!-- id: areas-de-interacao.design.2 -->
Desenhe o limite do ícone, o limite acionável e o espaço até o próximo alvo em camadas separadas. Em telas estreitas, permita que os controles mudem de linha antes de reduzir a área ativa.

<!-- id: areas-de-interacao.design.3 -->
### 1. Mesmo ícone, alvos diferentes

<!-- id: areas-de-interacao.design.4 -->
Mude a dimensão dos botões e ajuste a quantidade. Experimente acionar o espaço interno perto das bordas. O ícone mantém o mesmo tamanho.

<!-- id: areas-de-interacao.design.6 -->
### 2. Rótulo acionável

<!-- id: areas-de-interacao.design.7 -->
Toque no texto da opção ou na caixa. Em seguida, use `Tab` e `Espaço` para comparar o percurso por teclado. O conjunto oferece uma única parada.

<!-- id: areas-de-interacao.design.9 -->
### O que registrar

<!-- id: areas-de-interacao.design.10 -->
- Anote as dimensões reais por variante e a separação entre ações adjacentes.

<!-- id: areas-de-interacao.design.11 -->
- Identifique quais áreas acionam o mesmo destino e quais executam ações independentes.

## Design Tokens

<!-- id: areas-de-interacao.tokens.1 -->
### Tokens semânticos sugeridos

<!-- id: areas-de-interacao.tokens.notice -->
Os valores são exemplos de decisões de design. Avalie cada combinação no contexto de uso. Os nomes são sugestões do Magoo e os tipos seguem o formato DTCG.

- `target.size.minimum` (dimension) — Referência de tamanho mínimo AA, sujeita a exceções. Exemplo: 24px

- `target.size.comfortable` (dimension) — Meta para uso frequente. Exemplo: 44px

- `target.gap` (dimension) — Distância inicial entre controles. Exemplo: 8px

- `target.icon.size` (dimension) — Dimensão visual do ícone. Exemplo: 16px

- `target.padding.inline` (dimension) — Preenchimento interno em cada lateral. Exemplo: 14px

<!-- id: areas-de-interacao.tokens.4 -->
### Do valor básico ao componente

<!-- id: areas-de-interacao.tokens.5 -->
Um token primitivo guarda um valor. O token semântico explica sua finalidade. Crie um token específico do componente apenas quando precisar especializar essa decisão.

- size.24 (24px) → target.size.minimum → toolbar.target.size

- size.44 (44px) → target.size.comfortable → button.target.size

- space.8 (8px) → target.gap → pagination.gap

<!-- id: areas-de-interacao.tokens.7 -->
### Regras de comportamento do Magoo

<!-- id: areas-de-interacao.tokens.8 -->
Estas orientações complementam os tokens e não são tipos do DTCG.

- target.hitTest — Confira onde cada acionamento produz efeito.

- target.separation — Evite áreas sobrepostas entre ações diferentes.

- target.alternative — Ofereça uma ação simples para operações de arraste.

## Gherkin

<!-- id: areas-de-interacao.acceptance-criteria.1 -->
Na metodologia BDD, descreva o contexto, a ação e os resultados observáveis em cada modalidade.

<!-- id: areas-de-interacao.acceptance-criteria.2 -->
### Cenário: Ajustar uma quantidade

<!-- id: areas-de-interacao.acceptance-criteria.3 -->
#### Navegação por teclado

<!-- id: areas-de-interacao.acceptance-criteria.4 -->
1. DADO que há uma quantidade disponível

<!-- id: areas-de-interacao.acceptance-criteria.5 -->
1. QUANDO uso `Tab` e aciono Aumentar com `Enter`

<!-- id: areas-de-interacao.acceptance-criteria.6 -->
1. ENTÃO VEJO a quantidade aumentar em uma unidade

<!-- id: areas-de-interacao.acceptance-criteria.7 -->
#### Leitor de telas para desktop

<!-- id: areas-de-interacao.acceptance-criteria.8 -->
1. DADO que estou no controle de quantidade

<!-- id: areas-de-interacao.acceptance-criteria.9 -->
1. QUANDO percorro os dois botões

<!-- id: areas-de-interacao.acceptance-criteria.10 -->
1. ENTÃO OUÇO nomes distintos para diminuir e aumentar

<!-- id: areas-de-interacao.acceptance-criteria.11 -->
#### Leitor de telas para dispositivos móveis

<!-- id: areas-de-interacao.acceptance-criteria.12 -->
1. DADO que localizei Aumentar

<!-- id: areas-de-interacao.acceptance-criteria.13 -->
1. QUANDO ativo com `toque duplo`

<!-- id: areas-de-interacao.acceptance-criteria.14 -->
1. ENTÃO OUÇO a nova quantidade

<!-- id: areas-de-interacao.acceptance-criteria.15 -->
#### Cenário: Acionar o rótulo

<!-- id: areas-de-interacao.acceptance-criteria.16 -->
1. DADO que a caixa está desmarcada

<!-- id: areas-de-interacao.acceptance-criteria.17 -->
1. QUANDO toco no texto associado

<!-- id: areas-de-interacao.acceptance-criteria.18 -->
1. ENTÃO VEJO somente essa caixa marcada

## Pontos de atenção

<!-- id: areas-de-interacao.considerations.1 -->
### Como avaliar o espaçamento?

<!-- id: areas-de-interacao.considerations.2 -->
Na exceção de espaçamento do critério 2.5.8, centralize um círculo de 24 pixels CSS de diâmetro na caixa delimitadora de cada alvo menor. O círculo não pode intersectar outro alvo nem o círculo de outro alvo menor. Uma distância fixa entre ícones não resolve todos os casos.

<!-- id: areas-de-interacao.considerations.3 -->
Examine também as exceções de controle equivalente, conteúdo em linha, controle definido pelo agente de usuário e apresentação essencial. A exceção de espaçamento não se aplica ao critério 2.5.5.

<!-- id: areas-de-interacao.considerations.4 -->
### Na implementação

<!-- id: areas-de-interacao.considerations.5 -->
- Meça a área acionável em pixels CSS. Teste centro, bordas e intervalos com ponteiro e toque. A margem externa não amplia o botão.

<!-- id: areas-de-interacao.considerations.6 -->
- Associe o rótulo ao controle e preserve uma única ativação. Verifique se camadas transparentes interceptam ações vizinhas.

## Componentes relacionados

<!-- id: areas-de-interacao.related.1 -->
A relação direta envolve o próprio controle. A condicional depende da variante ou das ações disponíveis. A contextual descreve como o entorno afeta o foco.

- Botão (botao, direct) — Amplie o botão sem precisar ampliar o ícone. [areas-de-interacao.botao, botao.designer-guide.12]

- Checkbox (checkbox, direct) — Inclua o texto da opção no alvo da caixa. [areas-de-interacao.checkbox, checkbox.interaction-design.20]

- Radio Button (radio-button, direct) — Separe as linhas para evitar a escolha de outra opção. [areas-de-interacao.radio-button, radio-button.interaction-design.20]

- Switch (switch, direct) — Permita alternar pelo rótulo associado. [areas-de-interacao.switch, switch.interaction-design.20]

- Slider (slider, direct) — Facilite o ajuste do marcador com toque. [areas-de-interacao.slider, slider.interaction-design.20]

- Select (Combo) (select, direct) — Preserve o alvo do campo inteiro ao exibir o ícone de abertura. [areas-de-interacao.select, select.interaction-design.20]

- Accordion (accordion, direct) — Faça o cabeçalho acionável responder além do ícone. [areas-de-interacao.accordion, accordion.interaction-design.20]

- Paginação (paginacao, direct) — Separe números e controles de avanço. [areas-de-interacao.paginacao, paginacao.interaction-design.23]

- Tabbar (tabbar, direct) — Reserve espaço para cada destino mesmo com rótulos longos. [areas-de-interacao.tabbar, tabbar.block.15]

- Input "password" (input-password, direct) — Separe o botão de revelar senha da área de edição. [areas-de-interacao.input-password, input-password.block.14]

- Input "search" (input-search, direct) — Diferencie o alvo de limpar do alvo de pesquisar. [areas-de-interacao.input-search, input-search.block.14]

- Chips e tags (chips-tags, conditional) — Separe remoção e seleção quando ambas existirem. [areas-de-interacao.chips-tags, chips-tags.designer-guide.11]

- Cards (cards, conditional) — Preserve alvos independentes para as ações internas. [areas-de-interacao.cards, cards.designer-guide.3]

- Links (links, conditional) — Avalie a exceção de texto em linha conforme o contexto. [areas-de-interacao.links, links.designer-guide.6]

- Drag'n'Drop (drag-drop, direct) — Ofereça controles que permitam mover sem arraste. [areas-de-interacao.drag-drop, drag-drop.designer-guide.4]

- Layout e ordem do conteúdo (layout-ordem-conteudo, contextual) — Confira a separação dos alvos após a reorganização em uma coluna. [areas-de-interacao.layout-ordem-conteudo, layout-ordem-conteudo.designer-guide.4]

## Referências

<!-- id: areas-de-interacao.references.1 -->
Consulte as referências de Áreas de interação e verifique as condições e exceções de cada critério.

<!-- id: areas-de-interacao.references.2 -->
**Importante:** A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: areas-de-interacao.references.3 -->
**Isenção de responsabilidade:** Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: areas-de-interacao.references.4 -->
### WCAG 2.2

- [2.5.8 · AA · Tamanho do alvo (mínimo)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

- [2.5.5 · AAA · Tamanho do alvo (aprimorado)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)

- [2.5.7 · AA · Movimentos de arraste](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)

<!-- id: areas-de-interacao.references.6 -->
### Referências complementares

- [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/)
