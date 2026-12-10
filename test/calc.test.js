import test from "node:test";
import assert from "node:assert/strict";
import { somar, subtrair, multiplicar, dividir } from "../src/calc.js";

test("soma", () => assert.equal(somar(2, 3), 5));
test("subtração", () => assert.equal(subtrair(5, 3), 2));
test("multiplicação", () => assert.equal(multiplicar(4, 3), 12));
test("divisão", () => assert.equal(dividir(9, 3), 3));
test("divisão por zero lança erro", () => assert.throws(() => dividir(1, 0), /Divisão por zero/));
