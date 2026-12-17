import test from "node:test";
import assert from "node:assert/strict";
import { normalizeHex, measureContrast, fontGuidance } from "../js/contrast.js";

test("Cores sRGB opacas com 3 ou 6 dígitos", () => {
  assert.equal(normalizeHex(" #abc "), "#AABBCC");
  assert.equal(normalizeHex("03f"), "#0033FF");
  for (const invalid of ["", "1", "ggg", "#fff0", "12345678", "##000"])
    assert.equal(measureContrast(invalid, "fff"), null);
});

test("WCAG compara valores antes de arredondar", () => {
  assert.equal(measureContrast("28856e", "fff").normal, false);
  assert.equal(measureContrast("a89361", "fff").large, false);
  assert.equal(measureContrast("777", "fff").large, true);
  assert.equal(measureContrast("000", "fff").ratio, 21);
});

test("APCA 0.1.9 preserva polaridade e a razão WCAG independe da ordem", () => {
  for (const [text, background, expected] of [
    ["345125", "fff", 90.4],
    ["fff", "345125", -94.8],
    ["888", "fff", 63.1],
    ["123", "123", 0],
    ["000", "fff", 106],
    ["fff", "000", -107.9],
  ]) {
    const result = measureContrast(text, background);
    assert.equal(Number(result.lc.toFixed(1)), expected);
    assert.equal(result.ratio, measureContrast(background, text).ratio);
  }
});

test("Pesos 100 a 900 seguem a magnitude do Lc sem arredondamento prévio", () => {
  const green = measureContrast("345125", "fff").lc;
  assert.deepEqual(
    fontGuidance(green).sizes,
    [48, 32, 21, 16, 15.5, 14.5, 14, 16, 18],
  );
  assert.deepEqual(fontGuidance(green), fontGuidance(-green));
  assert.equal(fontGuidance(74.99).usage, "short");
  assert.equal(fontGuidance(-75).usage, "body");
  assert.equal(fontGuidance(90).usage, "preferred");
});

test("Contraste insuficiente nunca exibe códigos internos como tamanhos", () => {
  assert.ok(fontGuidance(0).sizes.every((size) => size === null));
  assert.ok(fontGuidance(29.99).sizes.every((size) => size === null));
  assert.deepEqual(fontGuidance(30).sizes.slice(0, 3), [null, null, 120]);
});
