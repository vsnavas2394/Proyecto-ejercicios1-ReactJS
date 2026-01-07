import { useState } from "react";

export default function Ej3Lista() {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);

  function agregar() {
    const valor = texto.trim();
    if (valor === "") return;

    setLista([...lista, valor]);
    setTexto("");
  }

  function eliminar(index) {
    setLista(lista.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h2>Ejercicio 3 - Lista dinámica con añadir y eliminar elementos</h2>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nuevo elemento"
      />
      <button onClick={agregar}>Agregar</button>

      <ul>
        {lista.map((item, index) => (
          <li key={index} style={{ marginBottom: "8px" }}>
            {item}
            <button
              onClick={() => eliminar(index)}
              style={{ marginLeft: "10px" }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
