# Chips e tags

- ID: `chips-tags`
- Categoria: estrutura
- Versão do conteúdo: 1.9.0
- Autoria: Marcelo Sales (biblioteca Magoo, licença MIT)
- Fonte original: https://magoo.cc/componentes/estrutura/chips-tags.html
- Gerado a partir do repositório do Magoo. Não edite à mão; regenere a partir de content/componentes.

Resumo: Representam categorias, escolhas e filtros, distinguindo etiquetas informativas, opções selecionáveis e itens removíveis.
[Foco visível](../fundamentos/foco-visivel.md) — Diferencie seleção e remoção. Após remover um item, mostre onde o foco ficou. [foco-visivel.chips-tags]
[Áreas de interação](../fundamentos/areas-de-interacao.md) — Separe remoção e seleção quando ambas existirem. [areas-de-interacao.chips-tags]
[Cores e contraste](../fundamentos/cores-e-contraste.md) — Diferencie filtros selecionados com uma marca além da cor. [cores-e-contraste.chips-tags]

<!-- id: interaction-design -->
## Design de interação

<!-- id: chips-tags.designer-guide.frame -->
<!-- id: chips-tags.designer-guide.1 -->
### Guia rápido para designers

<!-- id: chips-tags.designer-guide.2 -->
#### Quando usar

<!-- id: chips-tags.designer-guide.3 -->
Use etiquetas para classificar conteúdo e chips interativos para escolhas ou filtros. O nome visual não determina o comportamento.

<!-- id: chips-tags.designer-guide.4 -->
#### O que desenhar

<!-- id: chips-tags.designer-guide.5 -->
Mostre variantes informativa, selecionável, de navegação e removível. Inclua foco, seleção, nomes longos, quebra de linha e ausência de itens.

<!-- id: chips-tags.designer-guide.6 -->
#### Como se comporta

<!-- id: chips-tags.designer-guide.7 -->
Etiquetas são lidas; opções alteram seleção; links navegam; o botão de remoção elimina apenas o item identificado.

<!-- id: chips-tags.designer-guide.8 -->
#### O que documentar no Figma

<!-- id: chips-tags.designer-guide.9 -->
Defina seleção única ou múltipla, aplicação imediata ou confirmada, alvo da remoção e destino do foco após remover cada item e o último.

<!-- id: chips-tags.designer-guide.10 -->
#### Como revisar

<!-- id: chips-tags.designer-guide.11 -->
Revise contraste entre variantes, rótulos e alvos no desenho. Na implementação, teste seleção, remoção, retorno do foco e leitura dos resultados.

<!-- id: chips-tags.designer-guide.12 -->
Adaptação editorial das orientações desta página. O desenho registra decisões; a verificação do comportamento depende da implementação.

<!-- id: chips-tags.13 -->
### Função e variantes

1. <!-- id: chips-tags.15 --> Não apresente uma etiqueta estática como botão. Diferencie seleção persistente de uma ação momentânea e de um link para uma categoria.
2. <!-- id: chips-tags.16 --> Para escolhas independentes, explicite a seleção múltipla; para alternativas exclusivas, explicite a escolha única. Reutilize as decisões dos componentes Checkbox e Radio Button.

<!-- id: chips-tags.17 -->
### Remoção e coleções

1. <!-- id: chips-tags.19 --> A remoção de um filtro deve mostrar os resultados atualizados. Se depender de Aplicar filtros, mantenha esse compromisso explícito antes e depois da remoção.
2. <!-- id: chips-tags.20 --> Defina foco no próximo controle equivalente, no anterior quando não houver próximo, ou no campo de inclusão quando a coleção ficar vazia. Evite fazer o foco desaparecer.
3. <!-- id: chips-tags.21 --> Permita quebra de linha e rótulos completos. Se a coleção for recolhida, ofereça um controle com quantidade e ação compreensíveis para mostrar os demais itens.

<!-- id: interaction-methods -->
## Métodos de interação

<!-- id: chips-tags.22 -->

<!-- id: chips-tags.23 -->
### Mouse e toque

<!-- id: chips-tags.24 -->
Leia etiquetas informativas sem acioná-las. Clique ou toque em uma opção para alterar sua seleção; use o controle de remoção para retirar somente aquele item. Acione links para abrir a categoria correspondente.

<!-- id: chips-tags.25 -->
### Teclado

<!-- id: chips-tags.keyboard-scope -->
Os comandos a seguir se aplicam somente às variantes interativas: chips selecionáveis, removíveis ou que executam uma ação ou navegam para outro conteúdo.

<!-- id: chips-tags.26 -->
Use `Tab` e `Shift + Tab` para percorrer links e botões. `Enter` ativa links; `Enter` ou `Espaço` aciona botões. Em escolhas nativas, `Espaço` alterna checkboxes e as `setas` percorrem o grupo de opções exclusivas. Etiquetas informativas não entram nessa sequência.

<!-- id: chips-tags.34 -->
### Leitor de telas para desktop

<!-- id: chips-tags.35 -->
Leia as etiquetas informativas pela navegação de leitura, sem colocá-las na sequência de foco. Quando houver interação, localize os controles por `Tab` ou navegação de formulários, ouça nome e estado, e selecione ou remova o item. Após remover, continue a partir do controle que recebeu o foco.

<!-- id: chips-tags.37 -->
### Leitor de telas para dispositivos móveis

<!-- id: chips-tags.38 -->
Explore as etiquetas ou use `deslizar` para percorrer itens. Em controles, ouça a função e o estado; use `toque duplo` para selecionar ou remover. Depois da remoção, continue pelo item seguinte ou pelo controle de inclusão definido.

<!-- id: acceptance-criteria -->
## Gherkin

<!-- id: chips-tags.41 -->

<!-- id: chips-tags.42 -->
Cenários BDD descrevem contexto, ação e resultados observáveis para orientar a revisão da implementação.

<!-- id: chips-tags.43 -->
### Cenário: consultar etiquetas e gerenciar filtros

<!-- id: chips-tags.44 -->
#### Navegação por teclado

1. <!-- id: chips-tags.46 --> DADO que há etiquetas informativas e filtros removíveis.
2. <!-- id: chips-tags.47 --> QUANDO percorro os controles com `Tab` e aciono a remoção com `Enter`.
3. <!-- id: chips-tags.50 --> ENTÃO VEJO somente o filtro identificado desaparecer e o foco continuar em um controle previsível; etiquetas informativas não recebem foco.

<!-- id: chips-tags.51 -->
#### Leitor de telas para desktop

1. <!-- id: chips-tags.53 --> DADO que uma opção selecionável está disponível.
2. <!-- id: chips-tags.54 --> QUANDO localizo e altero sua seleção com leitor de telas.
3. <!-- id: chips-tags.55 --> ENTÃO OUÇO o nome e o estado atualizado, distinguindo seleção de remoção.

<!-- id: chips-tags.56 -->
#### Leitor de telas para dispositivos móveis

1. <!-- id: chips-tags.58 --> DADO que uso leitor de telas em uma coleção de filtros.
2. <!-- id: chips-tags.59 --> QUANDO localizo “Remover filtro Portugal” e aciono com `toque duplo`.
3. <!-- id: chips-tags.61 --> ENTÃO percebo a remoção desse filtro e consigo continuar a exploração sem voltar ao início da página.

<!-- id: chips-tags.62 -->
#### Remover o último item

1. <!-- id: chips-tags.64 --> DADO que resta apenas um filtro removível.
2. <!-- id: chips-tags.65 --> QUANDO removo esse filtro por teclado.
3. <!-- id: chips-tags.66 --> ENTÃO VEJO o foco no controle definido para continuar a tarefa e os resultados sem aquele filtro.

<!-- id: considerations -->
## Pontos de atenção

<!-- id: chips-tags.67 -->

1. <!-- id: chips-tags.69 --> Escolha elementos pela função: texto para informação, link para destino, botão para ação e controles nativos para seleção. Não aninhe um botão de remoção dentro de outro botão ou link.
2. <!-- id: chips-tags.70 --> Nomeie a remoção com o item, como “Remover filtro Portugal”. Para botão de alternância, exponha `aria-pressed`; em checkbox ou radio nativos, preserve o estado próprio do controle.
3. <!-- id: chips-tags.72 --> Atualize foco após remoção por teclado e verifique a continuidade da exploração móvel. Comunique alterações relevantes nos resultados sem repetir anúncios em cada etiqueta.

<!-- id: references -->
## Referências

<!-- id: chips-tags.references.73 -->

<!-- id: chips-tags.references.74 -->
Referências adicionais sobre componentes do tipo Chips e tags.

<!-- id: chips-tags.references.76 -->
**Importante:**
A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: chips-tags.references.79 -->
**Isenção de responsabilidade:**
Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: chips-tags.review.1 -->
### Exemplos de chips e tags

<!-- id: chips-tags.review.2 -->
Os exemplos abaixo pertencem a design systems já usados nas referências do Magoo ou à sua família de implementação. Cada biblioteca define suas próprias variantes e comandos; uma tag informativa não herda automaticamente o comportamento de um chip interativo.

<!-- id: chips-tags.82 -->
[Carbon — Tag](https://www.carbondesignsystem.com/building-blocks/core/components/tag/guidelines)

<!-- id: chips-tags.review.3 -->
Carbon apresenta tags informativas, removíveis, selecionáveis e operacionais. Compare a finalidade de cada variante antes de adotar seu comportamento.

<!-- id: chips-tags.review.7 -->
[Material Web — Chips](https://material-web.dev/components/chip/)

<!-- id: chips-tags.review.8 -->
Implementação web do Material com exemplos de chips de assistência, filtro, entrada e sugestão. Os conjuntos usam um padrão próprio de navegação; os comandos não devem ser generalizados para todas as tags.

<!-- id: chips-tags.review.12 -->
[Adobe Spectrum — Tag group](https://spectrum.adobe.com/web/rsp/components/tag-group)

<!-- id: chips-tags.review.13 -->
Referência para grupos de tags, com orientações sobre quebra de linha, foco e interação. Consulte as condições de seleção e remoção da variante adotada.

<!-- id: chips-tags.review.17 -->
[USWDS — Tag](https://designsystem.digital.gov/components/tag/)

<!-- id: chips-tags.review.18 -->
Exemplo de etiqueta para destacar ou categorizar conteúdo. A documentação diferencia tags interativas e estáticas e alerta para a confusão com botões.

<!-- id: chips-tags.review.19 -->
### Referência complementar: seleção múltipla

<!-- id: chips-tags.review.20 -->
O padrão Checkbox do W3C APG é pertinente quando cada chip representa uma opção independente que pode ser marcada ou desmarcada. É uma referência de comportamento e semântica para essa variante, não um exemplo de chips e tags. Não se aplica a etiquetas informativas, links ou controles que apenas removem um item.

<!-- id: chips-tags.86 -->
[W3C APG — Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)
