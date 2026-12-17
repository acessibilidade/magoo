# Estados vazios

- ID: `estados-vazios`
- Categoria: mensagens
- Versão do conteúdo: 1.9.0
- Autoria: Marcelo Sales (biblioteca Magoo, licença MIT)
- Fonte original: https://magoo.cc/componentes/mensagens/estados-vazios.html
- Gerado a partir do repositório do Magoo. Não edite à mão; regenere a partir de content/componentes.

Resumo: Explicam a ausência de conteúdo e orientam o próximo passo, diferenciando primeiro uso, nenhum resultado e ausência de dados.
[Foco visível](../fundamentos/foco-visivel.md) — Destaque ações para iniciar uma tarefa ou limpar filtros, sem focar a ilustração. [foco-visivel.estados-vazios]
[Estados e feedback](../fundamentos/estados-e-feedback.md) — Diferencie ausência de dados, filtros sem resultados e falha. [estados-e-feedback.estados-vazios]

<!-- id: interaction-design -->
## Design de interação

<!-- id: estados-vazios.designer-guide.frame -->
<!-- id: estados-vazios.designer-guide.1 -->
### Guia rápido para designers

<!-- id: estados-vazios.designer-guide.2 -->
#### Quando usar

<!-- id: estados-vazios.designer-guide.3 -->
Use quando uma área não tiver conteúdo para apresentar. Confirme se a causa é ausência real, busca sem resultados, carregamento, erro ou falta de permissão.

<!-- id: estados-vazios.designer-guide.4 -->
#### O que desenhar

<!-- id: estados-vazios.designer-guide.5 -->
Mostre título, explicação curta e ação útil quando existir. Inclua variantes de primeiro uso e busca sem resultados; ilustrações são opcionais.

<!-- id: estados-vazios.designer-guide.6 -->
#### Como se comporta

<!-- id: estados-vazios.designer-guide.7 -->
A mensagem é lida na sequência da página. Uma ação pode criar conteúdo, limpar filtros ou abrir ajuda, com resultado previsível e sem foco automático desnecessário.

<!-- id: estados-vazios.designer-guide.8 -->
#### O que documentar no Figma

<!-- id: estados-vazios.designer-guide.9 -->
Registre causa, texto, ação, permissões, preservação dos filtros e comunicação de atualizações após uma busca.

<!-- id: estados-vazios.designer-guide.10 -->
#### Como revisar

<!-- id: estados-vazios.designer-guide.11 -->
No desenho, confira clareza e utilidade da ação. Na implementação, teste leitura, busca sem resultados, retorno ao conteúdo e estados de erro separados.

<!-- id: estados-vazios.designer-guide.12 -->
Adaptação editorial das orientações desta página. O desenho registra decisões; a verificação do comportamento depende da implementação.

<!-- id: estados-vazios.13 -->
### Causa e próximo passo

1. <!-- id: estados-vazios.15 --> No primeiro uso, explique o que aparecerá e como começar, quando a pessoa tiver permissão. Em busca sem resultados, mantenha a consulta e ofereça caminhos para ajustá-la.
2. <!-- id: estados-vazios.16 --> Não apresente erro de conexão como “Nenhum item”. Não incentive criar conteúdo quando o problema for permissão ou indisponibilidade.
3. <!-- id: estados-vazios.17 --> Prefira uma ação principal contextual, como “Criar primeiro projeto” ou “Limpar filtros”. Se não houver ação possível, explique a situação sem criar um botão sem utilidade.

<!-- id: estados-vazios.18 -->
### Leitura e atualização

1. <!-- id: estados-vazios.20 --> Mantenha a mensagem próxima da região vazia e preserve a hierarquia de títulos. Uma ilustração não substitui a explicação textual.
2. <!-- id: estados-vazios.21 --> Após busca ou filtro na mesma página, mantenha o foco no controle de origem quando ele continuar disponível e comunique a ausência de resultados. Uma navegação para outra página segue o padrão de navegação do produto.

<!-- id: interaction-methods -->
## Métodos de interação

<!-- id: estados-vazios.22 -->

<!-- id: estados-vazios.23 -->
### Mouse e toque

<!-- id: estados-vazios.24 -->
Leia a explicação na região sem conteúdo. Clique ou toque na ação disponível para criar um item, ajustar filtros ou obter ajuda. Sem ação, continue pela navegação da página.

<!-- id: estados-vazios.25 -->
### Teclado

<!-- id: estados-vazios.26 -->
A mensagem não exige foco. Use `Tab` e `Shift + Tab` para alcançar ações existentes; `Enter` ativa links, e `Enter` ou `Espaço` aciona botões. Continue a sequência para sair da região.

<!-- id: estados-vazios.32 -->
### Leitor de telas para desktop

<!-- id: estados-vazios.33 -->
Localize a região ou o título pela navegação de leitura e ouça a causa da ausência. Percorra as ações disponíveis e acione a que corresponde à tarefa. Após uma busca sem resultados, acompanhe a mensagem e retorne à consulta para ajustá-la.

<!-- id: estados-vazios.34 -->
### Leitor de telas para dispositivos móveis

<!-- id: estados-vazios.35 -->
Explore o título e a explicação ou use `deslizar` para percorrer o conteúdo. Em uma ação disponível, use `toque duplo` para continuar. A mensagem informativa é lida sem precisar ser ativada.

<!-- id: acceptance-criteria -->
## Gherkin

<!-- id: estados-vazios.38 -->

<!-- id: estados-vazios.39 -->
Cenários BDD descrevem contexto, ação e resultados observáveis para orientar a revisão da implementação.

<!-- id: estados-vazios.40 -->
### Cenário: compreender a ausência de resultados e continuar

<!-- id: estados-vazios.41 -->
#### Navegação por teclado

1. <!-- id: estados-vazios.43 --> DADO que uma busca não encontrou itens e há a ação Limpar filtros.
2. <!-- id: estados-vazios.44 --> QUANDO navego com `Tab` até essa ação e pressiono `Enter`.
3. <!-- id: estados-vazios.47 --> ENTÃO VEJO os filtros removidos e a região de resultados atualizada; a mensagem informativa não cria uma parada de foco adicional.

<!-- id: estados-vazios.48 -->
#### Leitor de telas para desktop

1. <!-- id: estados-vazios.50 --> DADO que pesquiso com leitor de telas na mesma página.
2. <!-- id: estados-vazios.51 --> QUANDO a pesquisa retorna zero resultados.
3. <!-- id: estados-vazios.52 --> ENTÃO OUÇO a ausência de resultados sem mudança inesperada de foco e consigo localizar orientações para revisar a busca.

<!-- id: estados-vazios.53 -->
#### Leitor de telas para dispositivos móveis

1. <!-- id: estados-vazios.55 --> DADO que uma área está vazia no primeiro uso e posso criar um item.
2. <!-- id: estados-vazios.56 --> QUANDO exploro seu título, explicação e ação com leitor de telas.
3. <!-- id: estados-vazios.57 --> ENTÃO OUÇO o que aparecerá ali e identifico a ação para começar, sem depender de uma ilustração.

<!-- id: estados-vazios.58 -->
#### Distinguir falha de ausência

1. <!-- id: estados-vazios.60 --> DADO que a consulta depende de uma conexão.
2. <!-- id: estados-vazios.61 --> QUANDO a conexão falha antes de retornar os dados.
3. <!-- id: estados-vazios.62 --> ENTÃO VEJO uma mensagem de falha e recuperação, sem afirmar que não existem itens.

<!-- id: considerations -->
## Pontos de atenção

<!-- id: estados-vazios.63 -->

1. <!-- id: estados-vazios.65 --> Use títulos e texto na ordem de leitura. Não atribua `tabindex` à mensagem apenas para torná-la perceptível. Ilustrações decorativas devem ter alternativa vazia.
2. <!-- id: estados-vazios.67 --> Quando a ausência de resultados surgir dinamicamente após uma ação, use uma mensagem de status programaticamente identificável, como `role="status"`, sem mover o foco. Evite anunciar todo o bloco com seus links e ilustrações.
3. <!-- id: estados-vazios.69 --> Não aplique anúncios automáticos indiscriminadamente a conteúdo estático. Verifique recuperação de erros, manutenção da consulta e disponibilidade real das ações conforme permissões.

<!-- id: references -->
## Referências

<!-- id: estados-vazios.references.70 -->

<!-- id: estados-vazios.references.71 -->
Referências adicionais sobre componentes do tipo Estados vazios.

<!-- id: estados-vazios.references.73 -->
**Importante:**
A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: estados-vazios.references.76 -->
**Isenção de responsabilidade:**
Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: estados-vazios.79 -->
[W3C — Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

<!-- id: estados-vazios.83 -->
[Carbon — Empty states](https://carbondesignsystem.com/patterns/empty-states-pattern/)
