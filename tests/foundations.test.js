import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";
import { root } from "../js/lib/paths.js";
import { foundations } from "../js/lib/foundations.js";
import { locales, localizedPath } from "../js/build/i18n.js";
import { foundationMarkdown, readZipEntries } from "../js/build/skills.js";

const page = async (path) =>
  load(await readFile(new URL(path.slice(1), root), "utf8"));
for (const foundation of foundations) {
  const relations = foundation.componentRelations;
  for (const { id } of locales) {
    test(`${foundation.name} em ${id}: navegação, exemplos e vínculos nos dois sentidos`, async () => {
      const path = localizedPath(id, foundation.path);
      const $ = await page(path);
      const home = await page("/" + id + "/index.html");
      assert.equal(home(`.foundation-link a[href="${path}"]`).length, 1);
      assert.equal($(".foundation > .nav-tabs button").length, 7);
      if (foundation.id === "foco-visivel") {
        assert.equal($(".focus-demo").length, 4);
        assert.equal(
          $(".demo-tabs .nav-tabs[data-manual] > .nav-link").length,
          2,
        );
      } else assert.equal($(".lab").length, 2);
      assert.equal(
        $("#tokens table").first().find("tbody tr").length,
        foundation.tokens.length,
      );
      assert.equal($("style,[style],script:not([src])").length, 0);
      const ids = $("[id]")
        .map((_, el) => el.attribs.id)
        .get();
      assert.equal(new Set(ids).size, ids.length);
      for (const el of $("[aria-controls]"))
        assert.ok(ids.includes(el.attribs["aria-controls"]));
      assert.deepEqual(
        $("#relation-filter option")
          .map((_, el) => el.attribs.value)
          .get(),
        ["", "direct", "conditional", "contextual"],
      );
      assert.equal($("[data-relation]").length, relations.length);
      for (const r of relations) {
        const url = localizedPath(id, r.path);
        const item = $(`[data-relation="${r.relationship}"] a[href="${url}"]`);
        assert.equal(item.length, 1, r.componentId);
        const component = await page(url);
        assert.equal(
          component(`.related-foundation a[href="${path}"]`).length,
          1,
        );
        assert.equal(
          component(`.related-foundation a[href="${path}"]`)
            .siblings("span")
            .text(),
          item.siblings("p").text(),
        );
      }
    });
    test(`${foundation.name} em ${id}: Gherkin e referências`, async () => {
      const $ = await page(localizedPath(id, foundation.path));
      const g = $("#acceptance-criteria");
      assert.equal(g.children("h2.titulo-mobile").length, 1);
      assert.equal(g.children("p.mt-3").length, 1);
      assert.equal(
        g.children("h4.mt-4").length,
        { "foco-visivel": 6, "cores-e-contraste": 6 }[foundation.id] ?? 4,
      );
      for (const title of g.children("h4")) {
        const steps = $(title)
          .next("ol.lista-detalhe.link-padrao")
          .children("li");
        assert.ok(steps.length >= 3);
        assert.match(steps.first().text(), /^(DADO|GIVEN)/);
        assert.match(steps.eq(1).text(), /^(QUANDO|WHEN)/);
        assert.match(steps.eq(2).text(), /^(ENTÃO|THEN)/);
      }
      assert.ok(
        g.find("code[data-interaction-label=true]").length >=
          (foundation.id === "foco-visivel" ? 8 : 1),
      );
      assert.equal($("#references > p strong").length, 2);
      for (const r of foundation.references) {
        const link = $(`#references a[href="${r.url}"]`);
        assert.equal(link.attr("target"), "_blank");
        assert.equal(link.attr("rel"), "noopener noreferrer");
        assert.equal(link.children(".sr-only").length, 1);
        assert.equal(
          link.next(".material-icons[aria-hidden=true]").text(),
          "open_in_new",
        );
      }
    });
  }
  test(`Skill offline: ${foundation.name}`, async () => {
    const file = `magoo-interacao/references/fundamentos/${foundation.id}.md`;
    const zip = readZipEntries(
      await readFile(new URL("downloads/magoo-interacao.zip", root)),
    );
    const doc = zip.get(file);
    assert.equal(doc, foundationMarkdown(foundation));
    assert.equal(doc, await readFile(new URL("skills/" + file, root), "utf8"));
    for (const r of relations)
      assert.ok(doc.includes(r.id) && doc.includes(r.sourceIds[0]));
    for (const token of foundation.tokens) assert.ok(doc.includes(token.id));
    assert.ok(!doc.includes("undefined"));
  });
}
