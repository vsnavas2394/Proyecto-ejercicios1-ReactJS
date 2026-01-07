import { useState } from "react";

function Ej4Filtro() {
  const [busqueda, setBusqueda] = useState("");
  const elementos = ["Perro", "Gato", "Pez"];

  const filtrados = elementos.filter(item =>
    item.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h2>Ejercicio 4 - Filtro de busqueda</h2>

      <input
        placeholder="Buscar..."
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <ul>
        {filtrados.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Ej4Filtro;
