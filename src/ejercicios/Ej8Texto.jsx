import { useState } from "react";

export default function Ej8Texto() {
  const [texto, setTexto] = useState("");

  // Contar palabras (evita contar espacios vacíos)
  const palabras = texto
    .trim()
    .split(/\s+/)
    .filter((p) => p !== "").length;

  return (
    <div>
      <h2>Ejercicio 8 - Contador de texto</h2>

      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribí algo..."
        rows={4}
      />

      <p>Caracteres: {texto.length}</p>
      <p>Palabras: {texto.trim() === "" ? 0 : palabras}</p>

      <button onClick={() => setTexto("")}>Limpiar</button>
    </div>
  );
}
