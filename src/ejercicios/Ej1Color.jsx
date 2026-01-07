import { useState } from "react";

export default function Ej1Color() {
  const [color, setColor] = useState("white");

  function cambiarColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setColor(`rgb(${r}, ${g}, ${b})`);
  }

  function resetear() {
    setColor("white");
  }

  return (
    <div style={{ backgroundColor: color, padding: 20 }}>
      <h2>Ejercicio 1 - Cambiar color</h2>

      <button onClick={cambiarColor}>Cambiar color</button>
      <button onClick={resetear}>Volver a empezar</button>
    </div>
  );
}
