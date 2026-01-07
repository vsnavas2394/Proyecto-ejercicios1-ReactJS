import { useState } from "react";

export default function Ej5Calculadora() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState("+");

  const n1 = Number(a);
  const n2 = Number(b);

  const resultado =
    a === "" || b === ""
      ? "-"
      : op === "+"
      ? n1 + n2
      : op === "-"
      ? n1 - n2
      : op === "*"
      ? n1 * n2
      : n2 === 0
      ? "No se puede dividir por 0"
      : n1 / n2;

  function resetear() {
    setA("");
    setB("");
    setOp("+");
  }

  return (
    <div>
      <h2>Ejercicio 5 - Calculadora</h2>

      <input
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
        placeholder="Número 1"
      />

      <select value={op} onChange={(e) => setOp(e.target.value)}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>

      <input
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
        placeholder="Número 2"
      />

      <p>Resultado: {resultado}</p>

      <button onClick={resetear}>Volver a empezar</button>
    </div>
  );
}
