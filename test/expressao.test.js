import test from "node:test";
import assert from "node:assert/strict";
import { calcularExpressao } from "../src/calc.js";

test("expressões válidas", () => {
  assert.equal(calcularExpressao("2 + 3 * 4"), 14);
  assert.equal(calcularExpressao("(2 + 3) * 4"), 20);
  assert.equal(calcularExpressao("-2 + 5"), 3);
  assert.equal(calcularExpressao("7 / 2"), 3.5);
  assert.equal(calcularExpressao("1.5 * 2"), 3);
});

test("entradas inválidas", () => {
  for (const t of ["", "2 +", "(1 + 2", "1 2", "2 ** 3", 42]) {
    assert.throws(() => calcularExpressao(t), /Expressão inválida/);
  }
});

test("tentativas de injeção são recusadas", () => {
  for (const t of ["process.exit()", "require('fs')", "1; alert(1)", "this"]) {
    assert.throws(() => calcularExpressao(t), /Expressão inválida/);
  }
});

test("divisão por zero na expressão", () => {
  assert.throws(() => calcularExpressao("1 / 0"), /Divisão por zero/);
});
