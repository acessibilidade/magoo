# Badge e indicador de status

- ID: `badge-status`
- Categoria: mensagens
- Versão do conteúdo: 1.9.0
- Autoria: Marcelo Sales (biblioteca Magoo, licença MIT)
- Fonte original: https://magoo.cc/componentes/mensagens/badge-status.html
- Gerado a partir do repositório do Magoo. Não edite à mão; regenere a partir de content/componentes.

Resumo: Comunicam contagens e estados associados a um item, com significado textual e atualizações compreensíveis.
[Foco visível](../fundamentos/foco-visivel.md) — Mantenha o foco no controle associado. Uma contagem estática não precisa de uma parada própria. [foco-visivel.badge-status]
[Cores e contraste](../fundamentos/cores-e-contraste.md) — Inclua uma indicação textual junto à cor do status. [cores-e-contraste.badge-status]
[Estados e feedback](../fundamentos/estados-e-feedback.md) — Atualize a contagem sem repetir o nome do controle. [estados-e-feedback.badge-status]

<!-- id: interaction-design -->
## Design de interação

<!-- id: badge-status.designer-guide.frame -->
<!-- id: badge-status.designer-guide.1 -->
### Guia rápido para designers

<!-- id: badge-status.designer-guide.2 -->
#### Quando usar

<!-- id: badge-status.designer-guide.3 -->
Use para contagens, pendências e estados curtos associados a um item. Para uma mensagem que exige explicação ou decisão, avalie Alertas ou Dialogs.

<!-- id: badge-status.designer-guide.4 -->
#### O que desenhar

<!-- id: badge-status.designer-guide.5 -->
Mostre texto de status, contagem, zero, valores altos e atualização. Defina relação visual com o item e diferenças que não dependam apenas de cor.

<!-- id: badge-status.designer-guide.6 -->
#### Como se comporta

<!-- id: badge-status.designer-guide.7 -->
O indicador é lido junto ao item. Se estiver associado a um link ou botão, a ação pertence a esse controle; a contagem não cria uma segunda ação.

<!-- id: badge-status.designer-guide.8 -->
#### O que documentar no Figma

<!-- id: badge-status.designer-guide.9 -->
Defina significado, origem e atualização do valor, tratamento do zero, abreviações e quais mudanças precisam ser comunicadas durante a tarefa.

<!-- id: badge-status.designer-guide.10 -->
#### Como revisar

<!-- id: badge-status.designer-guide.11 -->
Confira associação e legibilidade no desenho. Na implementação, teste nome do controle, leitura sem duplicação, mudanças relevantes e ausência de foco no indicador estático.

<!-- id: badge-status.designer-guide.12 -->
Adaptação editorial das orientações desta página. O desenho registra decisões; a verificação do comportamento depende da implementação.

<!-- id: badge-status.13 -->
### Significado e associação

1. <!-- id: badge-status.15 --> Diferencie quantidade de estado: “3 mensagens não lidas” informa uma contagem; “Pendente” informa uma condição. Evite números isolados sem contexto.
2. <!-- id: badge-status.16 --> Não use apenas verde, amarelo ou vermelho para transmitir um estado. Combine cor com texto compreensível; símbolos podem complementar o texto.
3. <!-- id: badge-status.17 --> Defina se zero aparece ou se o badge desaparece. Se mostrar “99+”, disponibilize o significado “mais de 99”; só informe quantidade exata quando o sistema a conhecer.

<!-- id: badge-status.18 -->
### Atualizações e ações

1. <!-- id: badge-status.20 --> Mantenha o indicador perto do item a que se refere. O rótulo principal deve continuar reconhecível quando a contagem ou o estado mudar.
2. <!-- id: badge-status.21 --> Diferencie estado persistente de aviso temporário. Priorize comunicar mudanças relevantes à tarefa e evite interrupções contínuas causadas por contadores em tempo real.

<!-- id: interaction-methods -->
## Métodos de interação

<!-- id: badge-status.22 -->

<!-- id: badge-status.23 -->
### Mouse e toque

<!-- id: badge-status.24 -->
Leia a contagem ou o estado junto ao item. Se houver link ou botão associado, clique ou toque nesse controle para abrir o conteúdo ou executar a ação. Um indicador isolado não exige acionamento.

<!-- id: badge-status.25 -->
### Teclado

<!-- id: badge-status.26 -->
Use `Tab` e `Shift + Tab` para percorrer controles associados, sem uma parada extra no badge. `Enter` ativa o link; `Enter` ou `Espaço` aciona o botão. Indicadores informativos são consultados no conteúdo, sem comando de ativação.

<!-- id: badge-status.32 -->
### Leitor de telas para desktop

<!-- id: badge-status.33 -->
Percorra o conteúdo para ouvir o estado e o item correspondente. Ao alcançar um controle com contagem, ouça seu contexto antes de acioná-lo. Acompanhe atualizações relevantes comunicadas durante a tarefa sem sair do controle atual.

<!-- id: badge-status.34 -->
### Leitor de telas para dispositivos móveis

<!-- id: badge-status.35 -->
Explore o item ou use `deslizar` para ouvir seu rótulo e indicador. Quando o item for um controle, use `toque duplo` para acioná-lo. Não é preciso ativar um indicador informativo para conhecer o estado.

<!-- id: acceptance-criteria -->
## Gherkin

<!-- id: badge-status.38 -->

<!-- id: badge-status.39 -->
Cenários BDD descrevem contexto, ação e resultados observáveis para orientar a revisão da implementação.

<!-- id: badge-status.40 -->
### Cenário: compreender uma contagem e um estado associado

<!-- id: badge-status.41 -->
#### Navegação por teclado

1. <!-- id: badge-status.43 --> DADO que o link Mensagens possui uma contagem de não lidas.
2. <!-- id: badge-status.44 --> QUANDO chego ao link com `Tab` e aciono `Enter`.
3. <!-- id: badge-status.47 --> ENTÃO VEJO a navegação para mensagens, sem uma parada de foco separada na contagem.

<!-- id: badge-status.48 -->
#### Leitor de telas para desktop

1. <!-- id: badge-status.50 --> DADO que há um controle com contagem e um item com status Pendente.
2. <!-- id: badge-status.51 --> QUANDO percorro esses elementos com leitor de telas.
3. <!-- id: badge-status.52 --> ENTÃO OUÇO a contagem com seu contexto e o estado do item, sem depender de cores nem ouvir a mesma informação em duplicidade.

<!-- id: badge-status.53 -->
#### Leitor de telas para dispositivos móveis

1. <!-- id: badge-status.55 --> DADO que exploro uma lista de itens com indicadores de status.
2. <!-- id: badge-status.56 --> QUANDO alcanço um item com leitor de telas no celular.
3. <!-- id: badge-status.57 --> ENTÃO OUÇO o nome e o estado correspondente sem precisar ativar o indicador.

<!-- id: badge-status.58 -->
#### Atualização relevante

1. <!-- id: badge-status.60 --> DADO que acompanho uma tarefa que atualiza seu estado na mesma página.
2. <!-- id: badge-status.61 --> QUANDO a tarefa é concluída.
3. <!-- id: badge-status.62 --> ENTÃO VEJO o novo estado e, com leitor de telas, OUÇO uma mensagem de conclusão sem deslocamento do foco nem anúncios repetidos.

<!-- id: considerations -->
## Pontos de atenção

<!-- id: badge-status.63 -->

1. <!-- id: badge-status.65 --> Texto de status não exige automaticamente `role="status"`. Reserve a semântica de mensagem dinâmica para mudanças relevantes que precisem ser apresentadas sem receber foco.
2. <!-- id: badge-status.67 --> Associe programaticamente a contagem ao controle ou contexto. Evite repetir a mesma informação no nome acessível, descrição e região de anúncio. Não esconda o único texto que comunica o estado.
3. <!-- id: badge-status.68 --> Não acrescente `tabindex` a badges informativos. Verifique contraste do texto, ampliação, valores longos e distinção sem cor; limite anúncios para evitar repetição contínua.

<!-- id: references -->
## Referências

<!-- id: badge-status.references.70 -->

<!-- id: badge-status.references.71 -->
Referências adicionais sobre componentes do tipo Badge e indicador de status.

<!-- id: badge-status.references.73 -->
**Importante:**
A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: badge-status.references.76 -->
**Isenção de responsabilidade:**
Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: badge-status.79 -->
[GOV.UK — Tag](https://design-system.service.gov.uk/components/tag/)

<!-- id: badge-status.83 -->
[W3C — Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
