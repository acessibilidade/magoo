# Movimento e preferências

Marcelo Sales · Magoo 1.9.0 · https://magoo.cc/pt-br/fundamentos/movimento-e-preferencias.html

Como preservar o sentido de uma mudança quando a pessoa reduz animações ou interrompe uma reprodução.

## Visão geral

<!-- id: movimento-e-preferencias.overview.1 -->
### Para que serve o movimento?

<!-- id: movimento-e-preferencias.overview.2 -->
Uma transição pode explicar de onde veio um painel ou para onde foi um item. Deslocamentos amplos, zoom e paralaxe também podem provocar desconforto vestibular, desorientação ou distração.

<!-- id: movimento-e-preferencias.overview.3 -->
### O que precisa permanecer?

<!-- id: movimento-e-preferencias.overview.4 -->
Desenhe primeiro os estados inicial e final. Uma mudança de posição pode ser comunicada por texto, uma seleção por uma marca e uma operação em andamento por uma mensagem de progresso.

<!-- id: movimento-e-preferencias.overview.5 -->
Diferencie movimento iniciado pela pessoa, reprodução automática e flashes. Cada situação tem riscos e critérios próprios.

## Design de interação

<!-- id: movimento-e-preferencias.design.1 -->
### Guia rápido para designers

<!-- id: movimento-e-preferencias.design.2 -->
Para cada transição, indique gatilho, duração, distância, efeito, alternativa reduzida e ponto de repouso. Remova o deslocamento dispensável em vez de apenas acelerá-lo.

<!-- id: movimento-e-preferencias.design.3 -->
### 1. Movimento opcional

<!-- id: movimento-e-preferencias.design.4 -->
Acione Mover e observe o destino indicado em texto. Ative a redução local e repita. Se o sistema já solicitar menos movimento, a troca será imediata nos dois casos.

<!-- id: movimento-e-preferencias.design.6 -->
### 2. Conteúdo sob controle

<!-- id: movimento-e-preferencias.design.7 -->
Inicie a sequência de dicas, pause e avance manualmente. A preferência de movimento não substitui o controle de atualizações. A sequência começa parada.

<!-- id: movimento-e-preferencias.design.9 -->
### O que revisar

<!-- id: movimento-e-preferencias.design.10 -->
- Confira se a tarefa continua compreensível sem assistir à transição. Preserve o foco e o acesso ao controle de pausa.

## Design Tokens

<!-- id: movimento-e-preferencias.tokens.1 -->
### Tokens semânticos sugeridos

<!-- id: movimento-e-preferencias.tokens.notice -->
Os valores são exemplos de decisões de design. Avalie cada combinação no contexto de uso. Os nomes são sugestões do Magoo e os tipos seguem o formato DTCG.

- `motion.duration.standard` (duration) — Duração de transição opcional. Exemplo: 300ms

- `motion.duration.reduced` (duration) — Mudança imediata. Exemplo: 0ms

- `motion.distance.short` (dimension) — Deslocamento curto. Exemplo: 8px

- `motion.distance.reduced` (dimension) — Sem deslocamento. Exemplo: 0px

- `motion.duration.feedback` (duration) — Retorno breve. Exemplo: 150ms

<!-- id: movimento-e-preferencias.tokens.4 -->
### Do valor básico ao componente

<!-- id: movimento-e-preferencias.tokens.5 -->
Um token primitivo guarda um valor. O token semântico explica sua finalidade. Crie um token específico do componente apenas quando precisar especializar essa decisão.

- duration.medium (300ms) → motion.duration.standard → panel.transition.duration

- duration.none (0ms) → motion.duration.reduced → panel.reduced.duration

<!-- id: movimento-e-preferencias.tokens.7 -->
### Regras de comportamento do Magoo

<!-- id: movimento-e-preferencias.tokens.8 -->
Estas orientações complementam os tokens e não são tipos do DTCG.

- motion.preference — Respeite a preferência do sistema e a redução local.

- motion.equivalence — Preserve a informação sem animação.

- motion.pause — Permita pausar e retomar de forma previsível.

## Gherkin

<!-- id: movimento-e-preferencias.acceptance-criteria.1 -->
Na metodologia BDD, descreva o contexto, a ação e os resultados observáveis em cada modalidade.

<!-- id: movimento-e-preferencias.acceptance-criteria.2 -->
### Cenário: Mudar de posição com menos movimento

<!-- id: movimento-e-preferencias.acceptance-criteria.3 -->
#### Navegação por teclado

<!-- id: movimento-e-preferencias.acceptance-criteria.4 -->
1. DADO que a redução local está ativa

<!-- id: movimento-e-preferencias.acceptance-criteria.5 -->
1. QUANDO aciono Mover com `Enter`

<!-- id: movimento-e-preferencias.acceptance-criteria.6 -->
1. ENTÃO VEJO a nova posição sem deslocamento animado

<!-- id: movimento-e-preferencias.acceptance-criteria.7 -->
#### Leitor de telas para desktop

<!-- id: movimento-e-preferencias.acceptance-criteria.8 -->
1. DADO que estou no botão Mover

<!-- id: movimento-e-preferencias.acceptance-criteria.9 -->
1. QUANDO aciono o botão

<!-- id: movimento-e-preferencias.acceptance-criteria.10 -->
1. ENTÃO OUÇO o destino sem mudança de foco

<!-- id: movimento-e-preferencias.acceptance-criteria.11 -->
#### Leitor de telas para dispositivos móveis

<!-- id: movimento-e-preferencias.acceptance-criteria.12 -->
1. DADO que a opção de redução está disponível

<!-- id: movimento-e-preferencias.acceptance-criteria.13 -->
1. QUANDO ativo a opção com `toque duplo`

<!-- id: movimento-e-preferencias.acceptance-criteria.14 -->
1. ENTÃO OUÇO a opção marcada

<!-- id: movimento-e-preferencias.acceptance-criteria.15 -->
#### Cenário: Pausar dicas

<!-- id: movimento-e-preferencias.acceptance-criteria.16 -->
1. DADO que a sequência está em andamento

<!-- id: movimento-e-preferencias.acceptance-criteria.17 -->
1. QUANDO aciono Pausar

<!-- id: movimento-e-preferencias.acceptance-criteria.18 -->
1. ENTÃO VEJO a dica atual permanecer até solicitar outra mudança

## Pontos de atenção

<!-- id: movimento-e-preferencias.considerations.1 -->
### Preferências do sistema

<!-- id: movimento-e-preferencias.considerations.2 -->
Consulte `prefers-reduced-motion: reduce` também quando a preferência mudar durante o uso. Aplique a alternativa a transições, rolagem suave e animações controladas por script. Evite depender do fim de uma animação para concluir a tarefa.

<!-- id: movimento-e-preferencias.considerations.3 -->
### Reprodução e flashes

<!-- id: movimento-e-preferencias.considerations.4 -->
Para movimento, piscadas ou rolagem que começam automaticamente, duram mais de cinco segundos e aparecem junto a outro conteúdo, ofereça pausa, parada ou ocultação, salvo quando essenciais. Atualizações automáticas em paralelo têm regra própria, sem esse limite de cinco segundos.

<!-- id: movimento-e-preferencias.considerations.5 -->
Evite flashes. O critério 2.3.1 trata da frequência e dos limites de flash geral e vermelho. A preferência de movimento reduzido não elimina esse risco.

<!-- id: movimento-e-preferencias.considerations.6 -->
### Na implementação

<!-- id: movimento-e-preferencias.considerations.7 -->
- Teste com redução ligada e desligada, inclusive durante a transição. Ao pausar, confirme que o conteúdo permanece disponível e que o foco não muda sozinho.

## Componentes relacionados

<!-- id: movimento-e-preferencias.related.1 -->
A relação direta envolve o próprio controle. A condicional depende da variante ou das ações disponíveis. A contextual descreve como o entorno afeta o foco.

- Carrossel (carrossel, direct) — Permita controlar a rotação e trocar slides sem deslocamento animado. [movimento-e-preferencias.carrossel, carrossel.designer-guide.6]

- Carregamento e progresso (carregamento-progresso, direct) — Preserve uma descrição textual ao remover o indicador animado. [movimento-e-preferencias.carregamento-progresso, carregamento-progresso.designer-guide.11]

- Accordion (accordion, conditional) — Mostre o painel imediatamente na variante reduzida. [movimento-e-preferencias.accordion, accordion.interaction-design.9]

- Modal (modal, conditional) — Remova zoom de entrada sem alterar o foco inicial. [movimento-e-preferencias.modal, modal.designer-guide.8]

- Abas (abas, conditional) — Troque o painel sem exigir que a pessoa acompanhe o deslocamento. [movimento-e-preferencias.abas, abas.designer-guide.6]

- Switch (switch, conditional) — Preserve a posição final e o estado mesmo sem transição. [movimento-e-preferencias.switch, switch.designer-guide.6]

- Toasts (toasts, conditional) — Evite que a entrada da mensagem atravesse a tela. [movimento-e-preferencias.toasts, toasts.designer-guide.6]

- Drag'n'Drop (drag-drop, conditional) — Indique a posição final em texto após reordenar. [movimento-e-preferencias.drag-drop, drag-drop.designer-guide.8]

- Menu (menu, conditional) — Preserve a identificação do submenu aberto sem animação. [movimento-e-preferencias.menu, menu.designer-guide.6]

- Layout e ordem do conteúdo (layout-ordem-conteudo, contextual) — Evite deslocamentos animados ao reorganizar conteúdos. [movimento-e-preferencias.layout-ordem-conteudo, layout-ordem-conteudo.designer-guide.10]

- Regiões da página (regioes-pagina, contextual) — Preserve o destino de navegação mesmo sem rolagem suave. [movimento-e-preferencias.regioes-pagina, regioes-pagina.designer-guide.text-4]

## Referências

<!-- id: movimento-e-preferencias.references.1 -->
Consulte as referências de Movimento e preferências e verifique as condições e exceções de cada critério.

<!-- id: movimento-e-preferencias.references.2 -->
**Importante:** A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: movimento-e-preferencias.references.3 -->
**Isenção de responsabilidade:** Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: movimento-e-preferencias.references.4 -->
### WCAG 2.2

- [2.3.3 · AAA · Animação de interações — permita desativar movimento não essencial.](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

- [2.2.2 · A · Pausar, parar, ocultar](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)

- [2.3.1 · A · Três flashes ou abaixo do limite](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)

<!-- id: movimento-e-preferencias.references.6 -->
### Referências complementares

- [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/)
