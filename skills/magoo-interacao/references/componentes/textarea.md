# Textarea

- ID: `textarea`
- Categoria: formularios
- Versão do conteúdo: 1.9.0
- Autoria: Marcelo Sales (biblioteca Magoo, licença MIT)
- Fonte original: https://magoo.cc/componentes/formularios/textarea.html
- Gerado a partir do repositório do Magoo. Não edite à mão; regenere a partir de content/componentes.

Resumo: Permite escrever e editar texto em várias linhas, com instruções, limites e recuperação de erros compreensíveis.
[Foco visível](../fundamentos/foco-visivel.md) — Preserve o foco na edição, no erro e na leitura de conteúdo somente para consulta. [foco-visivel.textarea]
[Estados e feedback](../fundamentos/estados-e-feedback.md) — Informe a proximidade do limite sem anunciar cada caractere. [estados-e-feedback.textarea]

<!-- id: interaction-design -->
## Design de interação

<!-- id: textarea.designer-guide.frame -->
<!-- id: textarea.designer-guide.1 -->
### Guia rápido para designers

<!-- id: textarea.designer-guide.2 -->
#### Quando usar

<!-- id: textarea.designer-guide.3 -->
Use para comentários, descrições e respostas longas. Para uma resposta curta sem quebras de linha, prefira um campo de linha única.

<!-- id: textarea.designer-guide.4 -->
#### O que desenhar

<!-- id: textarea.designer-guide.5 -->
Mostre rótulo persistente, instrução, área de edição, foco, erro e contador quando houver limite. Inclua conteúdo longo e telas pequenas.

<!-- id: textarea.designer-guide.6 -->
#### Como se comporta

<!-- id: textarea.designer-guide.7 -->
A pessoa escreve, revisa e inclui quebras com `Enter`. `Tab` sai do campo; o envio depende de uma ação explícita.

<!-- id: textarea.designer-guide.8 -->
#### O que documentar no Figma

<!-- id: textarea.designer-guide.9 -->
Defina tamanho inicial, crescimento, limite, regra de contagem, momento da validação e preservação de rascunhos.

<!-- id: textarea.designer-guide.10 -->
#### Como revisar

<!-- id: textarea.designer-guide.11 -->
No desenho, confira estados e leitura do conteúdo longo. Na implementação, teste edição, zoom, nome acessível, mensagens e manutenção do texto após falha.

<!-- id: textarea.designer-guide.12 -->
Adaptação editorial das orientações desta página. O desenho registra decisões; a verificação do comportamento depende da implementação.

<!-- id: textarea.15 -->
### Rótulo e instruções

1. <!-- id: textarea.17 --> Explique o conteúdo esperado antes da edição. Não use o placeholder como único rótulo nem como única instrução.
2. <!-- id: textarea.18 --> Diferencie vazio, preenchido, foco, erro, somente leitura e indisponível. Um campo somente leitura permite consultar o texto; indisponibilidade precisa de motivo quando não for evidente.

<!-- id: textarea.19 -->
### Espaço e limites

1. <!-- id: textarea.21 --> Reserve altura adequada à resposta esperada. Preserve acesso ao texto completo por redimensionamento, crescimento ou rolagem; não esconda conteúdo com uma altura fixa sem alternativa.
2. <!-- id: textarea.22 --> Se houver limite, informe-o antecipadamente e explique se o excedente é impedido ou sinalizado. Não descarte silenciosamente texto colado nem apague o conteúdo após uma falha.

<!-- id: interaction-methods -->
## Métodos de interação

<!-- id: textarea.23 -->

<!-- id: textarea.24 -->
### Mouse e toque

<!-- id: textarea.25 -->
Clique ou toque no campo para posicionar o cursor e escrever. Selecione texto para revisar ou substituir; use o botão de envio para concluir. Ao rolar o texto, mantenha acesso às instruções e ao envio.

<!-- id: textarea.26 -->
### Teclado

<!-- id: textarea.27 -->
`Tab` entra no campo e avança ao próximo controle; `Shift + Tab` retorna ao anterior. Digite e use os comandos nativos de edição. `Enter` cria uma nova linha, sem enviar o formulário.

<!-- id: textarea.31 -->
### Leitor de telas para desktop

<!-- id: textarea.32 -->
Localize o campo pela navegação de formulários ou por `Tab`; ouça o rótulo e as instruções associadas. Entre no modo de edição quando necessário, escreva e revise pelas funções de edição do leitor. Saia com `Tab` para continuar.

<!-- id: textarea.35 -->
### Leitor de telas para dispositivos móveis

<!-- id: textarea.36 -->
Localize o campo por exploração ou `deslizar` e ative com `toque duplo`, conforme a configuração do leitor. Edite pelo teclado virtual; use os comandos do sistema para ocultá-lo e continue até a ação de envio.

<!-- id: acceptance-criteria -->
## Gherkin

<!-- id: textarea.39 -->

<!-- id: textarea.40 -->
Cenários BDD descrevem contexto, ação e resultados observáveis para orientar a revisão da implementação.

<!-- id: textarea.41 -->
### Cenário: escrever e revisar uma resposta em várias linhas

<!-- id: textarea.42 -->
#### Navegação por teclado

1. <!-- id: textarea.44 --> DADO que o campo está disponível e identificado.
2. <!-- id: textarea.45 --> QUANDO entro com `Tab`, escrevo, pressiono `Enter` e continuo a escrever.
3. <!-- id: textarea.48 --> ENTÃO VEJO as duas linhas preservadas e o formulário ainda não enviado.
4. <!-- id: textarea.49 --> QUANDO pressiono `Tab`, VEJO o foco no próximo controle.

<!-- id: textarea.51 -->
#### Leitor de telas para desktop

1. <!-- id: textarea.53 --> DADO que uso um leitor de telas no computador.
2. <!-- id: textarea.54 --> QUANDO localizo o campo e edito uma resposta.
3. <!-- id: textarea.55 --> ENTÃO OUÇO seu rótulo, reconheço a edição multilinha e consigo revisar o texto e as instruções associadas.

<!-- id: textarea.56 -->
#### Leitor de telas para dispositivos móveis

1. <!-- id: textarea.58 --> DADO que uso um leitor de telas no celular.
2. <!-- id: textarea.59 --> QUANDO localizo o campo e aciono com `toque duplo`.
3. <!-- id: textarea.61 --> ENTÃO percebo o teclado de edição disponível e consigo escrever, revisar e continuar até o envio sem perder o texto.

<!-- id: textarea.62 -->
#### Falha no envio

1. <!-- id: textarea.64 --> DADO que escrevi uma resposta válida.
2. <!-- id: textarea.65 --> QUANDO o envio falha por conexão.
3. <!-- id: textarea.66 --> ENTÃO VEJO o texto preservado e uma opção de tentar novamente; com leitor de telas, OUÇO a mensagem de falha sem precisar procurar por ela.

<!-- id: considerations -->
## Pontos de atenção

<!-- id: textarea.67 -->

1. <!-- id: textarea.69 --> Prefira o elemento nativo `textarea`, com `label` associado. Vincule instruções e erro por `aria-describedby`; sinalize erro detectado com `aria-invalid`.
2. <!-- id: textarea.74 --> Alinhe a contagem exibida à validação do servidor, inclusive para emojis e quebras de linha. Informe limites sem anunciar cada caractere digitado; comunique avisos relevantes sem interromper a edição repetidamente.
3. <!-- id: textarea.75 --> Preserve a edição nativa, a colagem e a saída por teclado. Valide persistência do texto após falhas, ampliação e acesso ao conteúdo com teclado e tecnologias assistivas.

<!-- id: references -->
## Referências

<!-- id: textarea.references.76 -->

<!-- id: textarea.references.77 -->
Referências adicionais sobre componentes do tipo Textarea.

<!-- id: textarea.references.79 -->
**Importante:**
A maior parte das referências estão na plataforma do curso junto com as aulas citadas neste material.

<!-- id: textarea.references.82 -->
**Isenção de responsabilidade:**
Os links indicados aqui não são recomendações, mas apenas uma curadoria de referências onde você pode encontrar componentes construídos. É importante ressaltar que não há uma unificação nos formatos de construção e não há garantias de que os links mencionados aqui cumpram todos os padrões de design. Dúvidas devem ser direcionadas para as respectivas equipes envolvidas nas construções dos materiais indicados. Antes de "copiar" algum modelo apresentado, leve em consideração que todos os materiais são atualizados constantemente e que os padrões (principalmente proprietários) podem sofrer alterações.

<!-- id: textarea.85 -->
[MDN — Textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea)

<!-- id: textarea.89 -->
[GOV.UK — Textarea](https://design-system.service.gov.uk/components/textarea/)
