# Estados e feedback

Marcelo Sales · Magoo 1.9.0 · https://magoo.cc/pt-br/fundamentos/estados-e-feedback.html

Como mostrar o que está disponível, o que mudou e qual ação a pessoa pode realizar em seguida.

## Visão geral

<!-- id: estados-e-feedback.overview.1 -->
### Estado ou resposta a uma ação?

<!-- id: estados-e-feedback.overview.2 -->
O estado descreve uma condição atual, como marcado ou expandido. O feedback informa o resultado de uma ação. Ao salvar um favorito, a marca permanece no botão e uma mensagem pode confirmar a atualização.

<!-- id: estados-e-feedback.overview.3 -->
### O que a pessoa precisa saber?

<!-- id: estados-e-feedback.overview.4 -->
Quem usa ampliação pode não ver uma mudança distante. Quem usa leitor de telas pode não perceber uma atualização apenas visual. Aproxime a resposta da ação e deixe uma forma de consultar o resultado.

<!-- id: estados-e-feedback.overview.5 -->
### Quando combinar estados?

<!-- id: estados-e-feedback.overview.6 -->
Um campo pode ter foco e erro. Um filtro pode estar selecionado e sob o ponteiro. Preserve os sinais relevantes quando esses estados coincidirem.

## Design de interação

<!-- id: estados-e-feedback.design.1 -->
### Guia rápido para designers

<!-- id: estados-e-feedback.design.2 -->
Para cada ação, desenhe a condição inicial, a espera, o resultado e a recuperação. Registre quem recebe foco e quais mensagens devem ser anunciadas sem interromper a tarefa.

<!-- id: estados-e-feedback.design.3 -->
### 1. Estado persistente

<!-- id: estados-e-feedback.design.4 -->
Marque o artigo como favorito. Mova o foco e volte ao botão. Confira se a mudança continua identificável sem depender de uma confirmação temporária.

<!-- id: estados-e-feedback.design.6 -->
### 2. Falha e recuperação

<!-- id: estados-e-feedback.design.7 -->
Simule uma falha ao salvar um rascunho. Depois desmarque a falha e tente novamente. Observe a espera, o resultado e a permanência do texto. Nenhum dado é enviado ou gravado.

<!-- id: estados-e-feedback.design.9 -->
### O que documentar

<!-- id: estados-e-feedback.design.10 -->
- Diferencie indisponível de somente leitura e seleção de ativação. Explique o motivo de um bloqueio e como prosseguir.

## Design Tokens

<!-- id: estados-e-feedback.tokens.1 -->
### Tokens semânticos sugeridos

<!-- id: estados-e-feedback.tokens.notice -->
Os valores são exemplos de decisões de design. Avalie cada combinação no contexto de uso. Os nomes são sugestões do Magoo e os tipos seguem o formato DTCG.

- `state.selected.surface` (color) — Fundo de seleção. Exemplo: #EDF2DF

- `feedback.error.text` (color) — Texto de erro. Exemplo: #981027

- `feedback.success.text` (color) — Confirmação. Exemplo: #345125

- `feedback.message.gap` (dimension) — Distância entre campo e mensagem. Exemplo: 8px

- `state.border.width` (dimension) — Espessura da borda de estado. Exemplo: 2px

<!-- id: estados-e-feedback.tokens.4 -->
### Do valor básico ao componente

<!-- id: estados-e-feedback.tokens.5 -->
Um token primitivo guarda um valor. O token semântico explica sua finalidade. Crie um token específico do componente apenas quando precisar especializar essa decisão.

- green.50 (#EDF2DF) → state.selected.surface → tab.selected.surface

- red.800 (#981027) → feedback.error.text → field.error.text

<!-- id: estados-e-feedback.tokens.7 -->
### Regras de comportamento do Magoo

<!-- id: estados-e-feedback.tokens.8 -->
Estas orientações complementam os tokens e não são tipos do DTCG.

- state.sync — Sincronize a indicação visual e o estado exposto.

- feedback.priority — Evite interromper a leitura com avisos rotineiros.

- feedback.retry — Preserve os dados para uma nova tentativa.

## Gherkin

<!-- id: estados-e-feedback.acceptance-criteria.1 -->
Na metodologia BDD, descreva o contexto, a ação e os resultados observáveis em cada modalidade.

<!-- id: estados-e-feedback.acceptance-criteria.2 -->
### Cenário: Salvar um rascunho

<!-- id: estados-e-feedback.acceptance-criteria.3 -->
#### Navegação por teclado

<!-- id: estados-e-feedback.acceptance-criteria.4 -->
1. DADO que a simulação de falha está ativa

<!-- id: estados-e-feedback.acceptance-criteria.5 -->
1. QUANDO aciono Salvar com `Enter`

<!-- id: estados-e-feedback.acceptance-criteria.6 -->
1. ENTÃO VEJO a falha, o texto preservado e a orientação para tentar de novo

<!-- id: estados-e-feedback.acceptance-criteria.7 -->
#### Leitor de telas para desktop

<!-- id: estados-e-feedback.acceptance-criteria.8 -->
1. DADO que estou no botão Salvar

<!-- id: estados-e-feedback.acceptance-criteria.9 -->
1. QUANDO inicio a operação

<!-- id: estados-e-feedback.acceptance-criteria.10 -->
1. ENTÃO OUÇO o resultado sem precisar procurar a mensagem

<!-- id: estados-e-feedback.acceptance-criteria.11 -->
#### Leitor de telas para dispositivos móveis

<!-- id: estados-e-feedback.acceptance-criteria.12 -->
1. DADO que localizei o botão de favorito

<!-- id: estados-e-feedback.acceptance-criteria.13 -->
1. QUANDO ativo o botão com `toque duplo`

<!-- id: estados-e-feedback.acceptance-criteria.14 -->
1. ENTÃO OUÇO a mudança de estado do botão

<!-- id: estados-e-feedback.acceptance-criteria.15 -->
#### Cenário: Tentar novamente

<!-- id: estados-e-feedback.acceptance-criteria.16 -->
1. DADO que o salvamento falhou

<!-- id: estados-e-feedback.acceptance-criteria.17 -->
1. QUANDO desmarco a falha e aciono Salvar

<!-- id: estados-e-feedback.acceptance-criteria.18 -->
1. ENTÃO VEJO a confirmação no lugar do erro

## Pontos de atenção

<!-- id: estados-e-feedback.considerations.1 -->
### Semântica de estado

<!-- id: estados-e-feedback.considerations.2 -->
Prefira controles nativos. Em um botão de alternância com nome estável, atualize `aria-pressed`. Para um acionador que revela conteúdo, sincronize `aria-expanded` com a apresentação do painel.

<!-- id: estados-e-feedback.considerations.3 -->
### Mensagens e erros

<!-- id: estados-e-feedback.considerations.4 -->
- Disponibilize a região de status antes de atualizar seu texto. Reserve alertas interruptivos para situações urgentes. Evite anunciar duas vezes a mesma informação.

<!-- id: estados-e-feedback.considerations.5 -->
- Identifique em texto o campo inválido e o problema. Associe a descrição ao campo e preserve a entrada durante a correção.

<!-- id: estados-e-feedback.considerations.6 -->
- Verifique ações repetidas durante a espera, falhas de conexão e recuperação com teclado e leitor de telas.

## Componentes relacionados

<!-- id: estados-e-feedback.related.1 -->
A relação direta envolve o próprio controle. A condicional depende da variante ou das ações disponíveis. A contextual descreve como o entorno afeta o foco.

- Botão (botao, direct) — Distinga acionamento momentâneo e estado pressionado persistente. [estados-e-feedback.botao, botao.designer-guide.12]

- Alertas (alertas, direct) — Reserve interrupções para mensagens urgentes. [estados-e-feedback.alertas, alertas.designer-guide.6]

- Toasts (toasts, direct) — Comunique o resultado sem retirar o foco da tarefa. [estados-e-feedback.toasts, toasts.designer-guide.10]

- Badge e indicador de status (badge-status, direct) — Atualize a contagem sem repetir o nome do controle. [estados-e-feedback.badge-status, badge-status.designer-guide.3]

- Estados vazios (estados-vazios, direct) — Diferencie ausência de dados, filtros sem resultados e falha. [estados-e-feedback.estados-vazios, estados-vazios.designer-guide.7]

- Validação de formulários (validacao-formularios, direct) — Associe a causa do erro e a orientação de correção ao campo. [estados-e-feedback.validacao-formularios, validacao-formularios.designer-guide.6]

- Carregamento e progresso (carregamento-progresso, direct) — Informe espera, conclusão, cancelamento ou falha. [estados-e-feedback.carregamento-progresso, carregamento-progresso.designer-guide.7]

- Upload de arquivos (upload-arquivos, direct) — Indique o resultado por arquivo e permita nova tentativa. [estados-e-feedback.upload-arquivos, upload-arquivos.designer-guide.5]

- Checkbox (checkbox, direct) — Exponha também o estado misto quando aplicável. [estados-e-feedback.checkbox, checkbox.designer-guide.6]

- Switch (switch, direct) — Mantenha o nome da preferência estável ao alternar. [estados-e-feedback.switch, switch.designer-guide.6]

- Accordion (accordion, direct) — Sincronize a indicação de expansão com o painel. [estados-e-feedback.accordion, accordion.interaction-design.9]

- Autocomplete (autocomplete, direct) — Informe resultados disponíveis e a sugestão ativa. [estados-e-feedback.autocomplete, autocomplete.designer-guide.3]

- Input "password" (input-password, direct) — Identifique a próxima ação ao revelar ou ocultar a senha. [estados-e-feedback.input-password, input-password.designer-guide.6]

- Input "email" (input-email, conditional) — Explique o formato esperado ao detectar erro. [estados-e-feedback.input-email, input-email.designer-guide.6]

- Textarea (textarea, conditional) — Informe a proximidade do limite sem anunciar cada caractere. [estados-e-feedback.textarea, textarea.designer-guide.5]

- Dialogs (dialogs, contextual) — Diferencie uma confirmação que exige decisão de uma mensagem de status. [estados-e-feedback.dialogs, dialogs.designer-guide.4]

- Radio Button (radio-button, direct) — Preserve a indicação da escolha ao mudar de grupo. [estados-e-feedback.radio-button, radio-button.designer-guide.6]

- Slider (slider, direct) — Exponha o valor atual e a unidade de medida. [estados-e-feedback.slider, slider.designer-guide.4]

- Datas e intervalos (datas-intervalos, direct) — Informe as datas escolhidas e os limites do intervalo. [estados-e-feedback.datas-intervalos, datas-intervalos.designer-guide.3]

- Detalhes e Mais informações (detalhes-mais-informacoes, direct) — Expresse se a informação complementar está aberta ou fechada. [estados-e-feedback.detalhes-mais-informacoes, detalhes-mais-informacoes.designer-guide.4]

- Listas (listas, conditional) — Informe o resultado ao remover ou reordenar um item. [estados-e-feedback.listas, listas.interaction-design.11]

- Breadcrumb (breadcrumb, contextual) — Destaque o destino atual sem sugerir outra ação. [estados-e-feedback.breadcrumb, breadcrumb.designer-guide.4]

## Referências

<!-- id: estados-e-feedback.references.1 -->
Consulte as referências de Estados e feedback e verifique as condições e exceções de cada critério.

<!-- id: estados-e-feedback.references.2 -->
**Importante:** A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: estados-e-feedback.references.3 -->
**Isenção de responsabilidade:** Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: estados-e-feedback.references.4 -->
### WCAG 2.2

- [4.1.2 · A · Nome, função e valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

- [4.1.3 · AA · Mensagens de status](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

- [3.3.1 · A · Identificação do erro](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)

<!-- id: estados-e-feedback.references.6 -->
### Referências complementares

- [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/)
