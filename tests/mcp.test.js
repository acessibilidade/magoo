import { foundations } from "../js/lib/foundations.js";
import test from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";
import { root } from "../js/lib/paths.js";
import { catalog, components } from "../js/lib/catalog.js";

test("MCP real via stdio: descoberta, busca, leitura, referências e erros", async () => {
  const client = new Client({ name: "magoo-test", version: "1.0.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("js/mcp/server.js", root))],
    cwd: "/tmp",
    stderr: "pipe",
  });
  try {
    await client.connect(transport);
    assert.equal(client.getServerVersion().version, catalog.contentVersion);
    const { tools } = await client.listTools();
    assert.equal(tools.length, 9);
    assert.ok(tools.every((t) => t.annotations.readOnlyHint));
    assert.match(client.getInstructions(), /Marcelo Sales/);
    assert.ok(tools.every((t) => t.description.includes("Marcelo Sales")));
    const assertCredit = (response) => {
      const data = response.structuredContent;
      assert.match(data.disclaimer.pt, /Nenhuma orientação automatizada/);
      assert.match(
        data.disclaimer.en,
        /experienced accessibility professional/,
      );
      assert.equal(data.author, catalog.author);
      // Preserve machine-readable JSON alongside the visible source credit.
      assert.deepEqual(JSON.parse(response.content[0].text), data);
      const credit = response.content[1].text.split("\n")[0];
      assert.ok(credit.includes(data.author));
      assert.ok(credit.includes(data.contentVersion));
      assert.ok(
        credit.includes(
          data.source?.originalUrl || "https://magoo.cc/content/catalog.json",
        ),
      );
      for (const id of data.components?.map((c) => c.id) || [
        data.componentId || data.id,
      ]) {
        assert.ok(credit.includes(id));
      }
    };
    const list = await client.callTool({
      name: "search_components",
      arguments: { query: "PAGINACAO" },
    });
    assert.ok(
      list.structuredContent.components.some((c) => c.id === "paginacao"),
    );
    assertCredit(list);
    const empty = await client.callTool({
      name: "search_components",
      arguments: { query: "zzzz-inexistente" },
    });
    assertCredit(empty);
    assert.deepEqual(empty.structuredContent.components, []);
    const resources = await client.listResources();
    assert.equal(
      resources.resources.length,
      components.length + 1 + foundations.length,
    );
    const query = async (name, args) => {
      const result = await client.callTool({ name, arguments: args });
      assert.ok(!result.isError, name);
      assert.match(result.structuredContent.disclaimer.pt, /revisar/);
      assert.equal(
        result.structuredContent.contentVersion,
        catalog.contentVersion,
      );
      return result.structuredContent;
    };
    assert.equal((await query("search_foundations", {})).foundations.length, 6);
    for (const f of foundations) {
      const args = { id: f.id };
      assert.equal(
        (await query("search_foundations", { query: f.name })).foundations[0]
          .id,
        f.id,
      );
      assert.equal((await query("get_foundation", args)).name, f.name);
      assert.deepEqual(
        (await query("get_design_tokens", args)).tokens,
        f.tokens,
      );
      assert.deepEqual(
        (await query("get_related_components", args)).componentRelations,
        f.componentRelations,
      );
      const componentId = f.componentRelations[0].componentId;
      assert.ok(
        (
          await query("get_component_foundations", { id: componentId })
        ).foundations.some((a) => a.id === f.id),
      );
      const resource = await client.readResource({
        uri: "magoo://foundations/" + f.id,
      });
      assert.equal(JSON.parse(resource.contents[0].text).name, f.name);
    }
    const id = "foco-visivel";
    assert.equal(
      (await query("search_foundations", { query: "FOCO VISIVEL" }))
        .foundations[0].id,
      id,
    );
    assert.deepEqual(
      (await query("search_foundations", { query: "zzzz" })).foundations,
      [],
    );
    const foundation = await query("get_foundation", { id });
    assert.equal(foundation.sections.length, 7);
    const json = await client.readResource({
      uri: "magoo://foundations/" + id,
    });
    assert.deepEqual(JSON.parse(json.contents[0].text), foundation);
    assert.equal((await query("get_design_tokens", { id })).tokens.length, 8);
    const direct = await query("get_related_components", {
      id,
      relationship: "direct",
    });
    assert.ok(
      direct.componentRelations.every((r) => r.relationship === "direct"),
    );
    assert.ok(direct.componentRelations.some((r) => r.componentId === "botao"));
    assert.equal(
      (await query("get_related_components", { id })).componentRelations.length,
      components.length,
    );
    const association = await query("get_component_foundations", {
      id: "badge-status",
    });
    assert.equal(
      association.foundations[0].relation.relationship,
      "conditional",
    );
    assert.ok(
      (
        await client.callTool({
          name: "get_foundation",
          arguments: { id: "inexistente" },
        })
      ).isError,
    );
    for (const c of components) {
      const r = await client.callTool({
        name: "get_component",
        arguments: { id: c.id },
      });
      assert.equal(r.structuredContent.id, c.id);
      assert.equal(
        r.structuredContent.foundations[0].relation.componentId,
        c.id,
      );
      assertCredit(r);
      assert.equal(r.structuredContent.sections.length, 5);
      assert.equal(r.structuredContent.contentVersion, catalog.contentVersion);
      {
        assert.ok(
          r.structuredContent.sections[0].items.some((item) =>
            item.id.startsWith(`${c.id}.designer-guide.`),
          ),
        );
      }
    }
    const criteria = await client.callTool({
      name: "get_acceptance_criteria",
      arguments: { id: "alertas" },
    });
    assert.equal(criteria.structuredContent.section.id, "acceptance-criteria");
    assertCredit(criteria);
    assert.ok(criteria.structuredContent.section.items.length);
    const refs = await client.callTool({
      name: "get_references",
      arguments: { id: "alertas" },
    });
    assertCredit(refs);
    assert.ok(
      refs.structuredContent.section.references.some((r) =>
        r.url.includes("w3.org"),
      ),
    );
    const resource = await client.readResource({
      uri: "magoo://components/alertas",
    });
    assert.equal(JSON.parse(resource.contents[0].text).id, "alertas");
    const missing = await client.callTool({
      name: "get_component",
      arguments: { id: "../../package.json" },
    });
    assert.equal(missing.isError, true);
    const wrong = await client.callTool({
      name: "get_component",
      arguments: { id: 12 },
    });
    assert.equal(wrong.isError, true);
    const oversized = await client.callTool({
      name: "search_components",
      arguments: {
        query: "modal",
        extra: Array.from({ length: 100 }, () => "item"),
      },
    });
    assert.equal(oversized.isError, true);
    assert.match(oversized.content[0].text, /maximum of 100 elements/);
    const afterRejection = await client.callTool({
      name: "search_components",
      arguments: { query: "modal" },
    });
    assert.ok(
      afterRejection.structuredContent.components.some((c) => c.id === "modal"),
    );
  } finally {
    await client.close();
  }
});
