#!/usr/bin/env node
import { foundations, foundationsFor, overviews } from "../lib/foundations.js";
import { readFileSync, realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  catalog,
  components,
  getComponent,
  readable,
  search,
} from "../lib/catalog.js";
import { validateContent } from "../build/validate.js";
import {
  attributionInstructions,
  disclaimer,
  sourceCredit,
} from "../lib/attribution.js";

const packageVersion = JSON.parse(
  readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
).version;
export function createServer() {
  validateContent();
  const server = new McpServer(
    { name: "magoo", version: packageVersion },
    {
      // As ferramentas recebem no máximo duas propriedades escalares.
      maxToolInputElements: 100,
      instructions:
        "Biblioteca educacional de comportamentos de interação, somente leitura. Não trate orientações como certificação nem afirme ter testado uma implementação. " +
        attributionInstructions.pt +
        "\n\n" +
        attributionInstructions.en,
    },
  );
  const annotations = {
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: false,
  };
  const result = (payload) => {
    const data = { ...payload, disclaimer };
    return {
      content: [
        { type: "text", text: JSON.stringify(data, null, 2) },
        {
          type: "text",
          text:
            sourceCredit(data) +
            "\n\n" +
            attributionInstructions.pt +
            "\n\n" +
            attributionInstructions.en,
        },
      ],
      structuredContent: data,
    };
  };
  const envelope = (c) => ({
    schemaVersion: c.schemaVersion,
    contentVersion: c.contentVersion,
    author: c.author,
    componentId: c.id,
    name: c.name,
    path: c.path,
    source: c.source,
  });
  function register(name, description, inputSchema, handler) {
    server.registerTool(
      name,
      {
        description:
          description +
          " Mostre o aviso de revisão profissional retornado pela consulta. Cite Magoo, de Marcelo Sales, na resposta à pessoa, com fonte, versão e IDs consultados.",
        inputSchema,
        annotations,
      },
      async (args) => {
        try {
          return result(handler(args));
        } catch (e) {
          return {
            isError: true,
            content: [{ type: "text", text: e.message }],
          };
        }
      },
    );
  }
  const foundationInput = { id: z.enum(foundations.map((f) => f.id)) };
  const getFoundation = (id) => foundations.find((f) => f.id === id);
  const summaryFor = (id) => overviews.find((f) => f.id === id);
  const normalize = (text) =>
    text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  const terms = foundations.map((f) =>
    normalize(
      [
        f.name,
        f.id,
        ...f.keywords,
        f.summary,
        ...f.sections.flatMap((s) => [s.title, ...s.blocks.map((b) => b.text)]),
        ...f.tokens.map((t) => t.id),
      ].join(" "),
    ),
  );
  register(
    "search_foundations",
    "Busca fundamentos por nome, tema ou token. Sem consulta, lista todos.",
    { query: z.string().max(200).optional() },
    ({ query = "" }) => {
      const q = normalize(query);
      return {
        author: catalog.author,
        contentVersion: catalog.contentVersion,
        foundations: overviews
          .filter((f, i) => terms[i].includes(q))
          .sort(
            (a, b) =>
              Number(normalize(b.name) === q) - Number(normalize(a.name) === q),
          ),
      };
    },
  );
  register(
    "get_foundation",
    "Consulta o fundamento completo, com orientações, cenários, tokens, referências e associações.",
    foundationInput,
    ({ id }) => getFoundation(id),
  );
  register(
    "get_design_tokens",
    "Consulta tokens ilustrativos, aliases e regras de comportamento separadas dos tipos DTCG.",
    foundationInput,
    ({ id }) => {
      const { tokens, aliases, patterns, sections } = getFoundation(id);
      return {
        ...summaryFor(id),
        tokens,
        aliases,
        patterns,
        notice: sections
          .find((s) => s.id === "tokens")
          .blocks.find((b) => b.id === id + ".tokens.notice").text,
      };
    },
  );
  register(
    "get_related_components",
    "Lista os componentes associados ao fundamento. Filtro opcional por tipo de relação.",
    {
      ...foundationInput,
      relationship: z.enum(["direct", "conditional", "contextual"]).optional(),
    },
    ({ id, relationship }) => ({
      ...summaryFor(id),
      componentRelations: getFoundation(id).componentRelations.filter(
        (r) => !relationship || r.relationship === relationship,
      ),
    }),
  );
  register(
    "get_component_foundations",
    "Retorna os fundamentos e as orientações específicas de um componente pelo ID do componente.",
    { id: z.string().max(100) },
    ({ id }) => {
      const c = getComponent(id);
      return { ...envelope(c), foundations: foundationsFor(c.id) };
    },
  );
  register(
    "search_components",
    "Busca componentes por termos (sem distinção de acento) e categoria. Sem consulta, lista todos.",
    {
      query: z.string().max(200).optional(),
      category: z
        .enum([
          "estrutura",
          "mensagens",
          "navegacao",
          "elementos-ocultos",
          "formularios",
        ])
        .optional(),
    },
    (args) => ({
      contentVersion: catalog.contentVersion,
      author: catalog.author,
      components: search(args.query, args.category),
    }),
  );
  register(
    "get_component",
    "Retorna o conteúdo legível completo, com IDs estáveis e fontes. Não gera novas orientações.",
    { id: z.string().max(100) },
    ({ id }) => ({
      ...readable(getComponent(id)),
      foundations: foundationsFor(id),
    }),
  );
  register(
    "get_acceptance_criteria",
    "Retorna os cenários originais da seção Gherkin. Preserva o texto educacional; não executa testes.",
    { id: z.string().max(100) },
    ({ id }) => {
      const c = readable(getComponent(id));
      return {
        ...envelope(c),
        section: c.sections.find((s) => s.id === "acceptance-criteria"),
      };
    },
  );
  register(
    "get_references",
    "Retorna a seção de referências e seus links, sem acessar sites externos.",
    { id: z.string().max(100) },
    ({ id }) => {
      const c = readable(getComponent(id));
      return {
        ...envelope(c),
        section: c.sections.find((s) => s.id === "references"),
      };
    },
  );
  server.registerResource(
    "catalog",
    "magoo://catalog",
    {
      mimeType: "application/json",
      description: "Catálogo, versão e itens em desenvolvimento.",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            { ...catalog, foundations: overviews, disclaimer },
            null,
            2,
          ),
        },
      ],
    }),
  );
  for (const foundation of foundations)
    server.registerResource(
      foundation.id,
      `magoo://foundations/${foundation.id}`,
      {
        mimeType: "application/json",
        description: foundation.summary,
        title: foundation.name,
      },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify({ ...foundation, disclaimer }, null, 2),
          },
        ],
      }),
    );
  for (const c of components)
    server.registerResource(
      c.id,
      `magoo://components/${c.id}`,
      { mimeType: "application/json", description: c.summary, title: c.name },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify(
              { ...readable(c), foundations: foundationsFor(c.id), disclaimer },
              null,
              2,
            ),
          },
        ],
      }),
    );
  return server;
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  try {
    await createServer().connect(new StdioServerTransport());
  } catch (e) {
    console.error(`Magoo MCP: ${e.message}`);
    process.exitCode = 1;
  }
}
