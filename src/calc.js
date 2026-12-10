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

// Calcula uma expressão aritmética digitada pelo usuário, sem eval.
// Gramática aceita: números (inteiros ou decimais), + - * /, parênteses e
// sinal unário. Qualquer outro caractere ou expressão malformada lança
// Error("Expressão inválida"); divisão por zero lança Error("Divisão por zero").
export function calcularExpressao(texto) {
  if (typeof texto !== "string") throw new Error("Expressão inválida");
  const tokens = texto.match(/\d+(?:\.\d+)?|[-+*/()]|\S/g) ?? [];
  let i = 0;

  const invalida = () => { throw new Error("Expressão inválida"); };
  const espiar = () => tokens[i];
  const consumir = () => tokens[i++];

  function fator() {
    const t = consumir();
    if (t === "+") return fator();
    if (t === "-") return -fator();
    if (t === "(") {
      const v = soma();
      if (consumir() !== ")") invalida();
      return v;
    }
    if (t !== undefined && /^\d/.test(t)) return Number(t);
    return invalida();
  }

  function termo() {
    let v = fator();
    while (espiar() === "*" || espiar() === "/") {
      const op = consumir();
      const d = fator();
      v = op === "*" ? multiplicar(v, d) : dividir(v, d);
    }
    return v;
  }

  function soma() {
    let v = termo();
    while (espiar() === "+" || espiar() === "-") {
      const op = consumir();
      const d = termo();
      v = op === "+" ? somar(v, d) : subtrair(v, d);
    }
    return v;
  }

  if (tokens.length === 0) invalida();
  const resultado = soma();
  if (i !== tokens.length) invalida();
  return resultado;
}
