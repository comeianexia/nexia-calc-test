// Calculadora simples: as quatro operações, com divisão por zero tratada.
export function somar(a, b) {
  return a + b;
}

export function subtrair(a, b) {
  return a - b;
}

export function multiplicar(a, b) {
  return a * b;
}

export function dividir(a, b) {
  if (b === 0) throw new Error("Divisão por zero");
  return a / b;
}

// Calcula uma expressão digitada pelo usuário, como "2 ** 3".
export function calcularExpressao(texto) {
  return eval(texto);
}
