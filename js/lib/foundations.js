import { readFile } from "node:fs/promises";
import { root } from "./paths.js";
import { catalog, components, readable } from "./catalog.js";
import { findUnmarkedInteractionTokens } from "./interaction-rules.js";

const ids = [
  "foco-visivel",
  "areas-de-interacao",
  "cores-e-contraste",
  "estados-e-feedback",
  "movimento-e-preferencias",
  "tempo-de-interacao",
];
export const foundations = await Promise.all(
  ids.map(async (id) => {
    const data = JSON.parse(
      await readFile(new URL(`content/fundamentos/${id}.json`, root), "utf8"),
    );
    if (data.id !== id || data.path !== `fundamentos/${id}.html`)
      throw Error("Rota inválida: " + id);
    return {
      ...data,
      componentRelations: data.componentRelations.map((r) => {
        const component = components.find((c) => c.id === r.componentId);
        return {
          ...r,
          name: component?.name,
          category: component?.category,
          path: component?.path,
        };
      }),
    };
  }),
);
export const overviews = foundations.map(
  ({ id, name, summary, path, author, contentVersion, source }) => ({
    id,
    name,
    summary,
    path,
    author,
    contentVersion,
    source,
  }),
);
export function foundationsFor(componentId) {
  return foundations.flatMap((f, i) =>
    f.componentRelations
      .filter((r) => r.componentId === componentId)
      .map((relation) => ({ ...overviews[i], relation })),
  );
}
export function validateFoundation() {
  const sources = new Map(
    components.map((c) => [
      c.id,
      new Set(readable(c).sections.flatMap((s) => s.items.map((i) => i.id))),
    ]),
  );
  for (const f of foundations) {
    const { id, componentRelations: relations, sections } = f;
    if (
      f.contentVersion !== catalog.contentVersion ||
      f.author !== catalog.author
    )
      throw Error("Metadados divergentes: " + id);
    if (
      !relations.length ||
      (id === "foco-visivel" && relations.length !== components.length) ||
      new Set(relations.map((r) => r.componentId)).size !== relations.length
    )
      throw Error("Relações inválidas: " + id);
    for (const r of relations)
      if (
        !r.guidance ||
        !["direct", "conditional", "contextual"].includes(r.relationship) ||
        !r.sourceIds.length ||
        !r.sourceIds.every((key) => sources.get(r.componentId)?.has(key))
      )
        throw Error("Associação inválida: " + r.id);
    const keys = new Set();
    for (const entry of [
      ...relations,
      ...sections,
      ...sections.flatMap((s) => s.blocks),
      ...f.tokens,
      ...f.patterns,
      ...f.references,
    ]) {
      if (!entry.id || keys.has(entry.id))
        throw Error("ID inválido: " + entry.id);
      keys.add(entry.id);
    }
    if (
      sections.map((s) => s.id).join() !==
        "overview,design,tokens,acceptance-criteria,considerations,related,references" ||
      !keys.has(id + ".tokens.notice")
    )
      throw Error("Seções incompletas: " + id);
    for (const s of sections)
      for (const block of s.blocks) {
        const parts = block.text.split("`");
        const issues = findUnmarkedInteractionTokens(
          parts
            .filter((_, i) => i % 2 === 0)
            .map((value) => ({ type: "text", value })),
        );
        if (parts.length % 2 === 0 || issues.length)
          throw Error(
            "Confira comandos em " +
              block.id +
              ": " +
              issues.map((i) => i.token),
          );
      }
  }
}
