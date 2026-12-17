// Text is localized with the rest of the page, including status templates.
export function combo(id, label, options) {
  const choices = options
    .map(([value, text]) => `<option value="${value}">${text}</option>`)
    .join("");
  return `<label for="${id}">${label}</label><div class="select-control"><select class="combo" id="${id}">${choices}</select></div>`;
}

function colorField(id, label, picker, value) {
  return `<div class="color-field">
    <label for="${id}-hex">${label}</label>
    <div class="color-inputs">
      <input type="color" id="${id}-picker" aria-label="${picker}" value="${value}">
      <input type="text" id="${id}-hex" value="${value.toUpperCase()}" autocomplete="off" spellcheck="false" aria-describedby="hex-help ${id}-error" required>
    </div>
    <p id="${id}-error" hidden>Informe 3 ou 6 dígitos de 0 a 9 ou de A a F.</p>
  </div>`;
}

export const demos = {
  targets: `${combo("target-size", "Dimensão do alvo", [
    ["44", "44 × 44 px"],
    ["24", "24 × 24 px"],
  ])}
 <div class="quantity" data-size="44">
 <button type="button" aria-label="Diminuir" translate="yes"><span aria-hidden="true" translate="no">−</span></button>
 <output aria-label="Quantidade">1</output>
 <button type="button" aria-label="Aumentar"><span aria-hidden="true" translate="no">+</span></button>
 </div>`,
  label:
    '<label class="target-label"><input type="checkbox"> Receber novidades</label>',
  contrast: `${combo("color-pair", "Par de cores", [
    ["primary", "Verde sobre branco"],
    ["gray", "Cinza sobre branco"],
    ["inverse", "Branco sobre verde"],
    ["custom", "Personalizado"],
  ])}
 <p id="hex-help">Use 3 ou 6 dígitos hexadecimais, com ou sem #. Exemplos: #036 e #003366.</p>
 <div class="color-fields">
 ${colorField("text", "Cor do texto", "Escolher cor do texto", "#345125")}
 ${colorField("background", "Cor do fundo", "Escolher cor do fundo", "#ffffff")}
 </div>
 <button type="button" id="swap-colors">Inverter cores</button>
 <p class="forced-note">Em cores forçadas, a amostra pode mudar. Os resultados usam as cores escolhidas.</p>
 <output aria-live="polite" aria-atomic="true" for="color-pair text-hex background-hex text-picker background-picker"></output>
 <section class="apca-type" aria-labelledby="apca-type-title" hidden>
 <h4 id="apca-type-title">Prévia tipográfica (APCA)</h4>
 <fieldset>
 <legend>Tamanho mínimo por peso de fonte (APCA)</legend>
 <p>Escolha uma combinação para aplicá-la ao texto abaixo. A amostra usa Barlow. Confira os traços da família usada no seu projeto.</p>
 <div class="apca-options">${Array.from({ length: 9 }, (_, i) => {
   const weight = (i + 1) * 100;
   return `<label> <input type="radio" name="apca-weight" value="${weight}"> <span> <strong>Peso ${weight}</strong> <span data-size></span> </span> </label>`;
 }).join(" ")}</div>
 </fieldset>
 <p class="sample-caption" role="status"></p>
 <p class="pair">Exemplo de texto comum</p>
 <span hidden data-original>Barlow · Prévia sem recomendação de tamanho</span>
 </section>
 <span hidden data-low>Aumente o contraste. Abaixo de |Lc| 30, não há recomendação de tamanho para texto.</span>
 <span hidden data-display>Reserve este par para letras muito grandes e espessas. Para leitura contínua, aumente o contraste.</span>
 <span hidden data-heading>Considere este par para títulos grandes. Para texto corrido, aumente o contraste.</span>
 <span hidden data-short>Considere este par para textos curtos. Para parágrafos, o APCA recomenda pelo menos |Lc| 75.</span>
 <span hidden data-body>O contraste alcança o nível mínimo sugerido para texto corrido. Confira o tamanho para o peso escolhido.</span>
 <span hidden data-preferred>O contraste alcança o nível preferencial para texto corrido. Confira o tamanho para o peso escolhido.</span>
 <span hidden data-unavailable>Sem indicação</span>
 <span hidden data-normal>Texto comum (AA)</span><span hidden data-large>Texto grande (AA)</span>
 <span hidden data-pass>Atinge</span><span hidden data-fail>Abaixo do mínimo</span>
 <span hidden data-invalid>Corrija os códigos de cor para ver os resultados.</span>`,
  grayscale: `<label><input type="checkbox"> Escala de cinza</label>
 <div class="signals"><strong><span aria-hidden="true" translate="no">✓</span> Concluído</strong><strong><span aria-hidden="true" translate="no">!</span> Erro</strong></div>`,
  favorite:
    '<button type="button" aria-pressed="false">Artigo favorito</button>',
  save: `<label>Rascunho <textarea rows="2"></textarea></label><label><input type="checkbox" checked> Simular falha</label>
 <button type="button">Salvar</button><output></output>
 <span hidden data-pending>Salvando…</span><span hidden data-error>Falha ao salvar. Desmarque Simular falha e tente novamente.</span><span hidden data-saved>Rascunho salvo na simulação.</span>`,
  motion: `<label><input type="checkbox"> Reduzir movimento neste exemplo</label>
 <div class="motion-track" aria-hidden="true"><span></span></div>
 <button type="button">Mover</button><output>Posição inicial</output>
 <span hidden data-end>Posição final</span>`,
  tips: `<strong>Dicas de navegação</strong>
 <p>Identifique o controle com foco.</p><p hidden>Confira a opção selecionada.</p><p hidden>Revise a mensagem de retorno.</p>
 <div class="lab-actions"><button type="button"><span>Iniciar</span><span hidden>Pausar</span></button><button type="button">Próxima dica</button></div>`,
  timer: `<div><span>Tempo restante em segundos</span> <strong role="timer" aria-live="off">30</strong></div>
 <div class="lab-actions"><button type="button">Iniciar contagem</button><button type="button" aria-disabled="true">Adicionar 30 segundos</button><button type="button" aria-disabled="true">Desligar limite</button></div>
 <output></output>
 <span hidden data-start>Você tem 30 segundos. Adicione tempo ou desligue o limite.</span>
 <span hidden data-added>Mais 30 segundos disponíveis.</span>
 <span hidden data-off>Limite desligado.</span>
 <span hidden data-expired>Prazo encerrado. Inicie outra contagem quando quiser.</span>`,
  history: `<button type="button">Mostrar aviso</button><output></output>
 <details><summary>Histórico</summary><p>Nenhum aviso até agora.</p></details>
 <span hidden data-report>Relatório disponível para consulta.</span>`,
};
