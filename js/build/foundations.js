import { combo, demos } from "./foundation-demos.js";
import { categoryNames } from "./categories.js";

const tabLabels = {
  design: "Design",
  tokens: "Tokens",
  considerations: "Cuidados",
  related: "Componentes",
};

const labels = {
  direct: "Direta",
  conditional: "Condicional",
  contextual: "Contextual",
};
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const code = (v) => `<code>${escape(v)}</code>`;
const token = (name) =>
  `<code>${escape(name).replaceAll(".", ".<wbr>")}</code>`;
function inline(value) {
  return value
    .split("`")
    .map((part, i) =>
      i % 2 === 0
        ? escape(part)
        : /^(Tab|Shift|Enter|Espaço|setas|Seta|deslizar|toque duplo)/.test(part)
          ? `<code data-interaction-label="true">${escape(part)}</code>`
          : code(part),
    )
    .join("");
}
function table(headers, rows) {
  return `<table role="table"><thead role="rowgroup"><tr role="row">${headers.map((h) => `<th role="columnheader" scope="col">${h}</th>`).join("")}</tr></thead><tbody role="rowgroup">${rows
    .map(
      (row) =>
        `<tr role="row"><th role="rowheader" scope="row">${row[0]}</th>${row
          .slice(1)
          .map((cell) => `<td role="cell">${cell}</td>`)
          .join("")}</tr>`,
    )
    .join("")}</tbody></table>`;
}
function related(relations) {
  return (
    `<div hidden id="relation-filter">${combo("relationship", "Filtrar por relação", [["", "Todas as relações"], ...Object.entries(labels)])}<output id="relation-count"></output></div>` +
    Object.entries(categoryNames)
      .map(([key, name]) =>
        !relations.some((r) => r.category === key)
          ? ""
          : `<section class="relation-group"><h3>${name}</h3><ul>${relations
              .filter((r) => r.category === key)
              .map(
                (r) =>
                  `<li data-relation="${r.relationship}"><a href="/${r.path}">${escape(r.name)}</a> · <strong>${labels[r.relationship]}</strong><p>${escape(r.guidance)}</p></li>`,
              )
              .join("")}</ul></section>`,
      )
      .join("")
  );
}
function example(key, foundation) {
  if (Object.hasOwn(demos, key))
    return `<div class="focus-demo lab lab-${key}">${demos[key]}</div>`;
  const basic = {
    button: '<button type="button" aria-pressed="false">Favorito</button>',
    field:
      '<label for="demo-name">Nome (obrigatório)</label><input required id="demo-name" autocomplete="off" aria-invalid="true" aria-describedby="demo-error"><p id="demo-error" aria-live="polite">Informe seu nome.</p>',
    tabs: '<div class="nav nav-tabs" role="tablist" aria-label="Preferências do exemplo" data-manual><button class="nav-link" type="button" role="tab" id="demo-profile" aria-selected="true" aria-controls="profile">Perfil</button><button class="nav-link" type="button" role="tab" id="demo-news" aria-selected="false" aria-controls="news" tabindex="-1">Avisos</button></div><div id="profile" role="tabpanel" aria-labelledby="demo-profile" tabindex="0">Ajuste os dados do perfil.</div><div id="news" role="tabpanel" aria-labelledby="demo-news" tabindex="0" hidden>Escolha quais avisos receber.</div>',
    surfaces: ["Claro", "Escuro", "Colorido", "Imagem", "Gradiente"]
      .map(
        (label) =>
          `<div><button type="button" aria-pressed="false">${label}</button></div>`,
      )
      .join(""),
  };
  if (basic[key])
    return `<div class="focus-demo demo-${key}">${basic[key]}</div>`;
  if (key === "anatomy")
    return '<figure class="focus-anatomy"><div><strong>Superfície adjacente</strong><span>Continuar</span></div><figcaption><strong>Componente</strong> · <span>Continuar</span><br><span>Contorno</span> <code>2px #005FCC</code> · <span>Distância</span> <code>2px</code> · <span>Raio</span> <code>6px</code></figcaption></figure>';
  if (key === "tokens")
    return table(
      ["Token", "Tipo", "Finalidade", "Exemplo"],
      foundation.tokens.map((t) => [
        token(t.id),
        code(t.type),
        escape(t.purpose),
        code(t.example),
      ]),
    );
  if (key === "aliases")
    return table(
      ["Valor básico", "Uso semântico", "Uso no componente"],
      foundation.aliases.map((a) => [
        token(a.primitive) + " " + code(a.example),
        token(a.semantic),
        token(a.component),
      ]),
    );
  if (key === "patterns")
    return table(
      ["Padrão", "Finalidade"],
      foundation.patterns.map((p) => [token(p.id), escape(p.guidance)]),
    );
  if (key === "relations") return related(foundation.componentRelations);
  if (["wcag", "resources"].includes(key))
    return (
      "<ul>" +
      foundation.references
        .filter((r) => r.group === key)
        .map(
          (r) =>
            `<li><a href="${r.url}" target="_blank" rel="noopener noreferrer">${escape(r.title)}<span class="sr-only"> (link externo, abre em uma nova aba)</span></a> <span class="material-icons" aria-hidden="true" translate="no">open_in_new</span></li>`,
        )
        .join("") +
      "</ul>"
    );
  throw Error("Exemplo desconhecido: " + key);
}
function blocks(s, foundation) {
  return s.blocks
    .map(({ type, text, label }, i, all) => {
      if (type === "notice")
        return `<p><strong>${escape(label)}</strong> ${escape(text)}</p>`;
      if (type === "demo") return example(text, foundation);
      if (type === "step" || type === "li") {
        const list = type === "step" ? "ol" : "ul";
        return (
          (all[i - 1]?.type === type
            ? ""
            : `<${list} class="lista-detalhe link-padrao">`) +
          `<li>${inline(text)}</li>` +
          (all[i + 1]?.type === type ? "" : `</${list}>`)
        );
      }
      if (!["h3", "h4", "p"].includes(type)) throw Error(type);
      return `<${type}${type === "h4" ? ' class="mt-4"' : i === 0 ? ' class="mt-3"' : ""}>${inline(text)}</${type}>`;
    })
    .join("");
}
export function renderFoundation($, notice, foundation) {
  $(".component-heading .eyebrow").replaceWith(
    '<nav class="page-breadcrumb" aria-label="Trilha de navegação"><ol><li><a href="/index.html">Índice geral</a></li><li><span class="breadcrumb-separator" aria-hidden="true" translate="no">/</span>Fundamentos</li></ol></nav>',
  );
  $(".component-heading h1").text(foundation.name);
  $(".component-heading > p").text(foundation.summary);
  $("title").text(foundation.name + " | Magoo");
  $('meta[property="og:title"],meta[name="twitter:title"]').attr(
    "content",
    foundation.name + " | Magoo",
  );
  $(
    'meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]',
  ).attr("content", foundation.summary);
  $("head").append(
    '<link rel="stylesheet" href="/css/focus.css"><script src="/js/focus.js" defer></script>',
  );
  if (foundation.id !== "foco-visivel")
    $("head").append('<script src="/js/foundation-demos.js" defer></script>');
  if (foundation.id === "cores-e-contraste")
    $("head").append('<script type="module" src="/js/contrast.js"></script>');
  $("#conteudo")
    .addClass("foundation")
    .html(
      notice +
        `<ul class="nav nav-tabs" role="tablist" aria-label="Seções do fundamento">${foundation.sections.map((s, i) => `<li role="presentation"><button class="nav-link" type="button" id="tab-${s.id}" role="tab" aria-controls="${s.id}" aria-selected="${i === 0}">${escape(tabLabels[s.id] ?? s.title)}</button></li>`).join("")}</ul><div class="tab-content">${foundation.sections.map((s) => `<div class="tab-pane" id="${s.id}" role="tabpanel" aria-labelledby="tab-${s.id}" tabindex="0"><h2 class="titulo-mobile">${escape(s.title)}</h2>${blocks(s, foundation)}</div>`).join("")}</div>`,
    );
}
