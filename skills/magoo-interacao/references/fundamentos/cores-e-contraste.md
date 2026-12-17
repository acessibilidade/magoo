# Cores e contraste

Marcelo Sales · Magoo 1.9.0 · https://magoo.cc/pt-br/fundamentos/cores-e-contraste.html

Como escolher pares de cores legíveis e comunicar significado mesmo quando as cores não são percebidas.

## Visão geral

<!-- id: cores-e-contraste.overview.1 -->
### Qual é a unidade de análise?

<!-- id: cores-e-contraste.overview.2 -->
Uma cor isolada não tem uma razão de contraste. Compare o conteúdo com o fundo que realmente aparece atrás dele em cada estado, tema e superfície.

<!-- id: cores-e-contraste.overview.3 -->
### Texto e controles

<!-- id: cores-e-contraste.overview.4 -->
Para texto comum, use a referência AA de 4,5:1. Para texto grande, 3:1. Nas WCAG, texto grande começa em 18 pontos ou 14 pontos em negrito, cerca de 24 ou 18,67 pixels CSS, respectivamente.

<!-- id: cores-e-contraste.overview.5 -->
Informação gráfica necessária para reconhecer controles e estados também precisa de contraste. Uma borda decorativa não tem a mesma função de uma marca que identifica a opção selecionada.

<!-- id: cores-e-contraste.apca.intro -->
### O que o APCA acrescenta?

<!-- id: cores-e-contraste.apca.definition -->
O APCA (Advanced Perceptual Contrast Algorithm) estima o contraste percebido entre texto e fundo. O resultado é expresso em Lc, uma medida de contraste de luminosidade. Para interpretar esse valor, considere o tamanho, o peso da fonte e a finalidade do texto.

<!-- id: cores-e-contraste.apca.scope -->
Use o APCA como apoio à decisão tipográfica. Para avaliar conformidade com as WCAG 2.2, aplique os critérios e o cálculo de contraste das próprias WCAG. Não há conversão direta entre Lc e uma razão como 4,5:1.

<!-- id: cores-e-contraste.overview.6 -->
### Quem se beneficia?

<!-- id: cores-e-contraste.overview.7 -->
Pessoas com baixa visão ou diferenças na percepção de cores e quem usa uma tela sob luz intensa podem perder detalhes que pareciam evidentes no monitor de criação.

## Design de interação

<!-- id: cores-e-contraste.design.1 -->
### Guia rápido para designers

<!-- id: cores-e-contraste.design.2 -->
Registre pares de texto e superfície, ícone e fundo, indicador e cor adjacente. Inclua erros, seleção, foco e variações de tema.

<!-- id: cores-e-contraste.design.3 -->
### 1. Compare pares de cores

<!-- id: cores-e-contraste.design.4 -->
Selecione um par pronto ou escolha as cores do texto e do fundo pelos seletores ou códigos hexadecimais. Use Inverter cores para comparar a razão WCAG e o Lc nas duas polaridades.

<!-- id: cores-e-contraste.apca.preview -->
Selecione um peso para ver a amostra em Barlow no tamanho indicado. Ao trocar as cores, o tamanho acompanha o novo Lc. Se o peso ficar sem indicação, a prévia usa 700 quando disponível. Sem indicação para texto, a amostra volta ao tamanho padrão.

<!-- id: cores-e-contraste.apca.polarity -->
#### Por que o sinal muda?

<!-- id: cores-e-contraste.apca.direction -->
No APCA, um valor positivo indica texto escuro sobre fundo claro. Um valor negativo indica texto claro sobre fundo escuro. O sinal informa a direção do contraste, chamada polaridade. Um número negativo não significa reprovação.

<!-- id: cores-e-contraste.apca.compare -->
Compare o verde (#345125) sobre branco (#FFFFFF) com o par invertido. A razão WCAG permanece igual. No APCA, o primeiro par resulta em Lc +90,4 e o segundo em Lc −94,8. Ao criar um tema escuro, avalie novamente cada par.

<!-- id: cores-e-contraste.apca.sample -->
O cinza (#888888) sobre branco resulta em Lc +63,1 e fica abaixo de 4,5:1 nas WCAG 2.2. Esse Lc, sozinho, não informa se a combinação é adequada para um parágrafo. Consulte a tabela tipográfica do APCA e examine a fonte em uso.

<!-- id: cores-e-contraste.apca.method -->
A calculadora usa cores sRGB opacas para conteúdo web. A avaliação AA considera a razão antes do arredondamento. O Lc é calculado com apca-w3 0.1.9 e exibido com uma casa decimal. Lc 0 indica contraste abaixo do limite de detecção do modelo ou cores iguais.

<!-- id: cores-e-contraste.design.6 -->
### 2. Leia o estado sem cor

<!-- id: cores-e-contraste.design.7 -->
Ative a escala de cinza. Confira se os nomes e os símbolos ainda diferenciam os estados. Este exercício não simula todas as formas de percepção de cores.

<!-- id: cores-e-contraste.design.9 -->
### O que registrar

<!-- id: cores-e-contraste.design.10 -->
- Especifique o par usado, a razão medida e o critério aplicável. Indique também a pista visual adicional, como sublinhado, símbolo ou texto.

## Design Tokens

<!-- id: cores-e-contraste.tokens.1 -->
### Tokens semânticos sugeridos

<!-- id: cores-e-contraste.tokens.notice -->
Os valores são exemplos de decisões de design. Avalie cada combinação no contexto de uso. Os nomes são sugestões do Magoo e os tipos seguem o formato DTCG.

- `color.text.primary` (color) — Texto principal. Exemplo: #22231F

- `color.surface.default` (color) — Superfície de leitura. Exemplo: #FFFFFF

- `color.text.inverse` (color) — Texto em fundo escuro. Exemplo: #FFFFFF

- `color.action.default` (color) — Ação sobre superfície clara. Exemplo: #345125

- `color.error.text` (color) — Descrição de erro. Exemplo: #981027

<!-- id: cores-e-contraste.tokens.4 -->
### Do valor básico ao componente

<!-- id: cores-e-contraste.tokens.5 -->
Um token primitivo guarda um valor. O token semântico explica sua finalidade. Crie um token específico do componente apenas quando precisar especializar essa decisão.

- neutral.900 (#22231F) → color.text.primary → card.text

- neutral.0 (#FFFFFF) → color.surface.default → card.background

- green.800 (#345125) → color.action.default → link.text

<!-- id: cores-e-contraste.apca.tokens -->
### O que registrar no design system?

<!-- id: cores-e-contraste.apca.record -->
Documente os tokens de texto e fundo na ordem de uso, o tema, a família tipográfica, o tamanho, o peso, a razão WCAG e o Lc com sinal e versão do APCA. Registre os resultados por combinação de tokens, pois uma cor isolada não possui contraste.

<!-- id: cores-e-contraste.tokens.7 -->
### Regras de comportamento do Magoo

<!-- id: cores-e-contraste.tokens.8 -->
Estas orientações complementam os tokens e não são tipos do DTCG.

- contrast.pair — Avalie cada par por estado e tema.

- color.redundancy — Preserve pistas além da cor.

- contrast.composition — Considere transparência e sobreposições.

## Gherkin

<!-- id: cores-e-contraste.acceptance-criteria.1 -->
Na metodologia BDD, descreva o contexto, a ação e os resultados observáveis em cada modalidade.

<!-- id: cores-e-contraste.acceptance-criteria.2 -->
### Cenário: Interpretar o contraste

<!-- id: cores-e-contraste.acceptance-criteria.3 -->
#### Navegação por teclado

<!-- id: cores-e-contraste.acceptance-criteria.4 -->
1. DADO que o seletor de pares está disponível

<!-- id: cores-e-contraste.acceptance-criteria.5 -->
1. QUANDO uso `Tab` para chegar ao seletor e escolho outro par com os comandos da plataforma

<!-- id: cores-e-contraste.acceptance-criteria.6 -->
1. ENTÃO VEJO a razão WCAG, as avaliações AA para texto comum e grande e o Lc do par escolhido

<!-- id: cores-e-contraste.acceptance-criteria.7 -->
#### Leitor de telas para desktop

<!-- id: cores-e-contraste.acceptance-criteria.8 -->
1. DADO que o leitor de telas está ativo

<!-- id: cores-e-contraste.acceptance-criteria.9 -->
1. QUANDO altero o par de cores

<!-- id: cores-e-contraste.acceptance-criteria.10 -->
1. ENTÃO OUÇO os resultados WCAG e APCA sem perder o foco no seletor

<!-- id: cores-e-contraste.acceptance-criteria.11 -->
#### Leitor de telas para dispositivos móveis

<!-- id: cores-e-contraste.acceptance-criteria.12 -->
1. DADO que uso o leitor de telas no celular

<!-- id: cores-e-contraste.acceptance-criteria.13 -->
1. QUANDO percorro os estados da amostra

<!-- id: cores-e-contraste.acceptance-criteria.14 -->
1. ENTÃO OUÇO o nome de cada estado mesmo sem perceber as cores

<!-- id: cores-e-contraste.acceptance-criteria.15 -->
#### Cenário: Retirar a cor

<!-- id: cores-e-contraste.acceptance-criteria.16 -->
1. DADO que a amostra está colorida

<!-- id: cores-e-contraste.acceptance-criteria.17 -->
1. QUANDO ativo a escala de cinza

<!-- id: cores-e-contraste.acceptance-criteria.18 -->
1. ENTÃO VEJO nomes e símbolos distintos para os estados

<!-- id: cores-e-contraste.custom.1 -->
#### Cenário: Inverter cores personalizadas

<!-- id: cores-e-contraste.custom.2 -->
1. DADO que informei texto preto e fundo branco pelos campos hexadecimais

<!-- id: cores-e-contraste.custom.3 -->
1. QUANDO aciono Inverter cores

<!-- id: cores-e-contraste.custom.4 -->
1. ENTÃO VEJO texto branco sobre preto, a mesma razão de 21:1 e o Lc com sinal negativo

<!-- id: cores-e-contraste.apca.preview.1 -->
#### Cenário: Experimentar um peso recomendado

<!-- id: cores-e-contraste.apca.preview.2 -->
1. DADO que o par verde sobre branco está selecionado

<!-- id: cores-e-contraste.apca.preview.3 -->
1. QUANDO escolho o peso 700

<!-- id: cores-e-contraste.apca.preview.4 -->
1. ENTÃO VEJO a amostra em Barlow com peso 700 e tamanho de 14 px, sem alteração das cores

## Pontos de atenção

<!-- id: cores-e-contraste.considerations.1 -->
### Como medir

<!-- id: cores-e-contraste.considerations.2 -->
Use a luminância relativa das cores finais. Divida a luminância mais clara acrescida de 0,05 pela mais escura acrescida de 0,05. Compare antes de arredondar. Uma razão de 4,49:1 fica abaixo de 4,5:1.

<!-- id: cores-e-contraste.considerations.3 -->
Em imagens e gradientes, examine a região de menor contraste sob o conteúdo. Verifique como a combinação muda ao redimensionar a tela.

<!-- id: cores-e-contraste.apca.type -->
### Como interpretar o Lc na prática?

<!-- id: cores-e-contraste.apca.weight -->
Mantendo as cores, compare um título grande em negrito e um parágrafo pequeno com traços finos. O Lc calculado permanece igual. O contraste recomendado pode mudar porque o tamanho e a espessura dos traços afetam a leitura.

<!-- id: cores-e-contraste.apca.review -->
- Consulte a orientação do APCA para o uso previsto. Confira a espessura real dos traços, pois fontes diferentes com o mesmo peso nominal podem ter aparências distintas.

<!-- id: cores-e-contraste.apca.limits -->
- Se as avaliações divergirem, registre os dois resultados e revise o par de cores ou a tipografia. Mantenha separadas as verificações de contraste não textual e de uso da cor como único sinal.

<!-- id: cores-e-contraste.considerations.4 -->
### Limites e exceções

<!-- id: cores-e-contraste.considerations.5 -->
- Texto incidental, logotipos e componentes inativos têm condições próprias. Um texto de exemplo dentro de campo ativo continua precisando de contraste.

<!-- id: cores-e-contraste.considerations.6 -->
- Para os elementos visuais necessários à identificação de controles, estados e gráficos, confira 3:1 com cores adjacentes, observadas as exceções do critério 1.4.11.

<!-- id: cores-e-contraste.considerations.7 -->
- Teste temas claros, escuros e cores forçadas. Confirme que links e mensagens continuam reconhecíveis.

<!-- id: cores-e-contraste.apca.lookup.1 -->
A calculadora usa a função fontLookupAPCA do apca-w3 0.1.9 para consultar os pesos de 100 a 900. A consulta usa o valor absoluto do Lc antes do arredondamento. Ao inverter as cores, o valor absoluto também pode mudar.

<!-- id: cores-e-contraste.apca.lookup.2 -->
Para texto corrido, a orientação simplificada do APCA sugere contraste de magnitude 75 ou mais e prefere 90 ou mais. Para o verde sobre branco do exemplo, a tabela interpolada indica 16 px no peso 400 e 14 px no peso 700. Essas indicações não definem conformidade com as WCAG.

## Componentes relacionados

<!-- id: cores-e-contraste.related.1 -->
A relação direta envolve o próprio controle. A condicional depende da variante ou das ações disponíveis. A contextual descreve como o entorno afeta o foco.

- Links (links, direct) — Preserve uma pista como o sublinhado para identificar links no texto. [cores-e-contraste.links, links.designer-guide.6]

- Botão (botao, direct) — Compare o texto com o fundo em cada estado disponível. [cores-e-contraste.botao, botao.designer-guide.12]

- Validação de formulários (validacao-formularios, direct) — Descreva o erro em texto além de mudar a borda. [cores-e-contraste.validacao-formularios, validacao-formularios.block.114]

- Badge e indicador de status (badge-status, direct) — Inclua uma indicação textual junto à cor do status. [cores-e-contraste.badge-status, badge-status.designer-guide.3]

- Alertas (alertas, direct) — Diferencie a gravidade com palavras e símbolos. [cores-e-contraste.alertas, alertas.designer-guide.6]

- Chips e tags (chips-tags, conditional) — Diferencie filtros selecionados com uma marca além da cor. [cores-e-contraste.chips-tags, chips-tags.designer-guide.11]

- Input "text" (input-text, direct) — Confira instruções, texto digitado e limites do campo. [cores-e-contraste.input-text, input-text.block.64]

- Checkbox (checkbox, direct) — Preserve o contraste da marca sobre o fundo da caixa. [cores-e-contraste.checkbox, checkbox.designer-guide.6]

- Switch (switch, direct) — Combine posição e estado textual ao mudar a cor. [cores-e-contraste.switch, switch.designer-guide.6]

- Abas (abas, direct) — Distinga seleção e foco mesmo em tons de cinza. [cores-e-contraste.abas, abas.designer-guide.6]

- Cards (cards, conditional) — Proteja o contraste do texto sobre imagens variáveis. [cores-e-contraste.cards, cards.designer-guide.5]

- Tabelas (tabelas, conditional) — Identifique a direção de ordenação além da mudança de cor. [cores-e-contraste.tabelas, tabelas.designer-guide.6]

- Carregamento e progresso (carregamento-progresso, direct) — Ofereça texto para acompanhar a evolução da barra. [cores-e-contraste.carregamento-progresso, carregamento-progresso.designer-guide.3]

- Indicador de etapas (indicador-etapas, direct) — Diferencie a etapa atual das concluídas com texto ou forma. [cores-e-contraste.indicador-etapas, indicador-etapas.designer-guide.5]

- Títulos (Cabeçalhos) (titulos, contextual) — Confira o tamanho e o peso reais antes de aplicar o limite de texto grande. [cores-e-contraste.titulos, titulos.designer-guide.8]

## Referências

<!-- id: cores-e-contraste.references.1 -->
Consulte as referências de Cores e contraste e verifique as condições e exceções de cada critério.

<!-- id: cores-e-contraste.references.2 -->
**Importante:** A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: cores-e-contraste.references.3 -->
**Isenção de responsabilidade:** Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: cores-e-contraste.references.4 -->
### WCAG 2.2

- [1.4.1 · A · Uso de cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

- [1.4.3 · AA · Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

- [1.4.11 · AA · Contraste não textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

<!-- id: cores-e-contraste.references.6 -->
### Referências complementares

- [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/)

- [APCA — Introdução ao contraste perceptual](https://git.apcacontrast.com/documentation/APCAeasyIntro.html)

- [APCA — Orientações de tamanho e peso da fonte](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html)

- [APCA — Calculadora e tabela tipográfica](https://apcacontrast.com/)

- [apca-w3 — Implementação de referência](https://github.com/Myndex/apca-w3)
