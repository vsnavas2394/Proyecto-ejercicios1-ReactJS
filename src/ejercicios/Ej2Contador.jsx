import { useState } from "react";

export default function Ej2Contador() {
  const [contador, setContador] = useState(0);

  function resetear() {
    setContador(0);
  }

  return (
    <div>
      <h2>Ejercicio 2 - Contador</h2>

      <p>Clics: {contador}</p>

      <button onClick={() => setContador(contador + 1)}>
        Contar clic
      </button>
      <button onClick={resetear}>Volver a empezar</button>
    </div>
  );
}
