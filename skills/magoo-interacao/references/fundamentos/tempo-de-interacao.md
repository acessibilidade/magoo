# Tempo de interação

Marcelo Sales · Magoo 1.9.0 · https://magoo.cc/pt-br/fundamentos/tempo-de-interacao.html

Como oferecer tempo para ler, decidir, concluir uma tarefa e recuperar informações após uma interrupção.

## Visão geral

<!-- id: tempo-de-interacao.overview.1 -->
### Quem controla o tempo?

<!-- id: tempo-de-interacao.overview.2 -->
Ler com ampliação, preencher dados por voz ou navegar por acionadores pode exigir mais tempo. Um aviso curto pode desaparecer antes de ser localizado. Um limite de sessão pode apagar o trabalho de vários minutos.

<!-- id: tempo-de-interacao.overview.3 -->
### Duração, espera ou limite?

<!-- id: tempo-de-interacao.overview.4 -->
Diferencie o atraso para mostrar uma dica, a duração de uma mensagem e o prazo para decidir. Identifique o que se perde quando cada período termina e como a pessoa pode continuar.

<!-- id: tempo-de-interacao.overview.5 -->
Se não houver motivo para limitar o tempo, mantenha a ação disponível até a pessoa concluir ou dispensar o conteúdo.

## Design de interação

<!-- id: tempo-de-interacao.design.1 -->
### Guia rápido para designers

<!-- id: tempo-de-interacao.design.2 -->
Desenhe o aviso prévio, as opções de extensão ou desativação, o fim do prazo e o retorno à tarefa. Registre se os dados serão preservados.

<!-- id: tempo-de-interacao.design.3 -->
### 1. Prazo simulado

<!-- id: tempo-de-interacao.design.4 -->
Inicie uma contagem de 30 segundos. Acrescente tempo ou desligue o limite. O exemplo fica nesta página e não encerra nenhuma sessão. O aviso já aparece no início.

<!-- id: tempo-de-interacao.design.6 -->
### 2. Mensagem recuperável

<!-- id: tempo-de-interacao.design.7 -->
Mostre o aviso e aguarde cinco segundos. A confirmação temporária desaparece, mas a mesma informação continua no histórico. O intervalo serve para demonstrar a recuperação.

<!-- id: tempo-de-interacao.design.9 -->
### O que documentar

<!-- id: tempo-de-interacao.design.10 -->
- Defina o início da contagem, o que reinicia o prazo, quais ações permanecem disponíveis e o destino do foco após uma interrupção.

## Design Tokens

<!-- id: tempo-de-interacao.tokens.1 -->
### Tokens semânticos sugeridos

<!-- id: tempo-de-interacao.tokens.notice -->
Os valores são exemplos de decisões de design. Avalie cada combinação no contexto de uso. Os nomes são sugestões do Magoo e os tipos seguem o formato DTCG.

- `timing.warning.lead` (duration) — Antecedência ilustrativa do aviso. Exemplo: 30000ms

- `timing.extension` (duration) — Acréscimo por solicitação no exemplo. Exemplo: 30000ms

- `timing.notice.duration` (duration) — Permanência do aviso recuperável. Exemplo: 5000ms

- `timing.hint.delay` (duration) — Espera para exibir uma dica. Exemplo: 300ms

- `timing.search.delay` (duration) — Espera após digitação na busca. Exemplo: 400ms

<!-- id: tempo-de-interacao.tokens.4 -->
### Do valor básico ao componente

<!-- id: tempo-de-interacao.tokens.5 -->
Um token primitivo guarda um valor. O token semântico explica sua finalidade. Crie um token específico do componente apenas quando precisar especializar essa decisão.

- duration.30s (30000ms) → timing.warning.lead → session.warning.lead

- duration.30s (30000ms) → timing.extension → session.extension

<!-- id: tempo-de-interacao.tokens.7 -->
### Regras de comportamento do Magoo

<!-- id: tempo-de-interacao.tokens.8 -->
Estas orientações complementam os tokens e não são tipos do DTCG.

- timing.control — Permita desligar, ajustar ou estender o limite quando aplicável.

- timing.recovery — Preserve a informação e a possibilidade de concluir a tarefa.

- timing.announcement — Anuncie avisos relevantes sem narrar cada segundo.

## Gherkin

<!-- id: tempo-de-interacao.acceptance-criteria.1 -->
Na metodologia BDD, descreva o contexto, a ação e os resultados observáveis em cada modalidade.

<!-- id: tempo-de-interacao.acceptance-criteria.2 -->
### Cenário: Controlar o prazo

<!-- id: tempo-de-interacao.acceptance-criteria.3 -->
#### Navegação por teclado

<!-- id: tempo-de-interacao.acceptance-criteria.4 -->
1. DADO que a contagem está ativa

<!-- id: tempo-de-interacao.acceptance-criteria.5 -->
1. QUANDO aciono o acréscimo com `Enter`

<!-- id: tempo-de-interacao.acceptance-criteria.6 -->
1. ENTÃO VEJO o tempo restante aumentar em 30 segundos

<!-- id: tempo-de-interacao.acceptance-criteria.7 -->
#### Leitor de telas para desktop

<!-- id: tempo-de-interacao.acceptance-criteria.8 -->
1. DADO que o leitor está ativo

<!-- id: tempo-de-interacao.acceptance-criteria.9 -->
1. QUANDO inicio a contagem

<!-- id: tempo-de-interacao.acceptance-criteria.10 -->
1. ENTÃO OUÇO o aviso inicial sem anúncios a cada segundo

<!-- id: tempo-de-interacao.acceptance-criteria.11 -->
#### Leitor de telas para dispositivos móveis

<!-- id: tempo-de-interacao.acceptance-criteria.12 -->
1. DADO que o limite está ativo

<!-- id: tempo-de-interacao.acceptance-criteria.13 -->
1. QUANDO desligo o limite com `toque duplo`

<!-- id: tempo-de-interacao.acceptance-criteria.14 -->
1. ENTÃO OUÇO que a contagem foi desativada

<!-- id: tempo-de-interacao.acceptance-criteria.15 -->
#### Cenário: Consultar o histórico

<!-- id: tempo-de-interacao.acceptance-criteria.16 -->
1. DADO que a confirmação temporária desapareceu

<!-- id: tempo-de-interacao.acceptance-criteria.17 -->
1. QUANDO abro o histórico

<!-- id: tempo-de-interacao.acceptance-criteria.18 -->
1. ENTÃO VEJO a mesma informação disponível

## Pontos de atenção

<!-- id: tempo-de-interacao.considerations.1 -->
### Alternativas do critério 2.2.1

<!-- id: tempo-de-interacao.considerations.2 -->
Para um limite definido pelo conteúdo, permita desligá-lo antes de encontrá-lo ou ajustá-lo previamente em uma faixa de pelo menos dez vezes o padrão. Outra opção é avisar antes do fim, dar ao menos 20 segundos para uma ação simples de extensão e permitir pelo menos dez extensões.

<!-- id: tempo-de-interacao.considerations.3 -->
Verifique separadamente as exceções de evento em tempo real sem alternativa, limite essencial e prazo superior a 20 horas. Os valores de tokens não determinam se uma exceção se aplica.

<!-- id: tempo-de-interacao.considerations.4 -->
### Inatividade e recuperação

<!-- id: tempo-de-interacao.considerations.5 -->
No nível AAA, avise sobre a duração da inatividade que pode causar perda de dados, salvo quando os dados forem preservados por mais de 20 horas sem ação. Teste a retomada após expiração real, inclusive em outra aba do navegador.

<!-- id: tempo-de-interacao.considerations.6 -->
- Em dicas abertas por foco ou ponteiro, confira dispensa, permanência e acesso ao conteúdo adicional conforme o critério 1.4.13. Um atraso fixo não resolve essas condições.

## Componentes relacionados

<!-- id: tempo-de-interacao.related.1 -->
A relação direta envolve o próprio controle. A condicional depende da variante ou das ações disponíveis. A contextual descreve como o entorno afeta o foco.

- Toasts (toasts, direct) — Mantenha a informação recuperável e as ações importantes disponíveis. [tempo-de-interacao.toasts, toasts.designer-guide.10]

- Alertas (alertas, direct) — Dê tempo para ler e agir sobre o aviso. [tempo-de-interacao.alertas, alertas.interaction-design.21]

- Carrossel (carrossel, direct) — Permita interromper a troca automática para concluir a leitura. [tempo-de-interacao.carrossel, carrossel.designer-guide.6]

- Tooltip e Popover (tooltip-popover, conditional) — Em variantes abertas pelo ponteiro, preserve a dica durante o percurso até ela. [tempo-de-interacao.tooltip-popover, tooltip-popover.designer-guide.8]

- Dialogs (dialogs, conditional) — Avise sobre o prazo e ofereça extensão antes da expiração. [tempo-de-interacao.dialogs, dialogs.designer-guide.10]

- Input "search" (input-search, conditional) — Ao atualizar durante a digitação, evite interromper a entrada. [tempo-de-interacao.input-search, input-search.designer-guide.10]

- Autocomplete (autocomplete, conditional) — Ignore resultados atrasados para um termo anterior. [tempo-de-interacao.autocomplete, autocomplete.designer-guide.3]

- Validação de formulários (validacao-formularios, contextual) — Mantenha o erro disponível durante a correção. [tempo-de-interacao.validacao-formularios, validacao-formularios.designer-guide.6]

- Upload de arquivos (upload-arquivos, conditional) — Permita acompanhar a espera e recuperar falhas sem repetir todo o envio. [tempo-de-interacao.upload-arquivos, upload-arquivos.designer-guide.9]

- Carregamento e progresso (carregamento-progresso, contextual) — Diferencie espera da operação e prazo para uma ação. [tempo-de-interacao.carregamento-progresso, carregamento-progresso.designer-guide.3]

- Menu (menu, conditional) — Preserve o submenu durante o percurso do ponteiro. [tempo-de-interacao.menu, menu.designer-guide.6]

## Referências

<!-- id: tempo-de-interacao.references.1 -->
Consulte as referências de Tempo de interação e verifique as condições e exceções de cada critério.

<!-- id: tempo-de-interacao.references.2 -->
**Importante:** A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: tempo-de-interacao.references.3 -->
**Isenção de responsabilidade:** Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: tempo-de-interacao.references.4 -->
### WCAG 2.2

- [2.2.1 · A · Tempo ajustável](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)

- [2.2.6 · AAA · Limites por inatividade](https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html)

- [2.2.2 · A · Pausar, parar, ocultar](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)

- [1.4.13 · AA · Conteúdo ao passar o ponteiro ou receber foco](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)

<!-- id: tempo-de-interacao.references.6 -->
### Referências complementares

- [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/)
