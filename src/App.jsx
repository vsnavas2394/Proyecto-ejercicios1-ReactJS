import { useState } from "react";

import Ej1Color from "./ejercicios/Ej1Color";
import Ej2Contador from "./ejercicios/Ej2Contador";
import Ej3Lista from "./ejercicios/Ej3Lista";
import Ej4Filtro from "./ejercicios/Ej4Filtro";
import Ej5Calculadora from "./ejercicios/Ej5Calculadora";
import Ej6Temporizador from "./ejercicios/Ej6Temporizador";
import Ej7Password from "./ejercicios/Ej7Password";
import Ej8Texto from "./ejercicios/Ej8Texto";
import Ej9Tareas from "./ejercicios/Ej9Tareas";

export default function App() {
  const [ejercicio, setEjercicio] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      <h1>Entrega de ejercicios - React</h1>

      {/* MENÚ */}
      <ul>
        <li><button onClick={() => setEjercicio(1)}>Ejercicio 1</button></li>
        <li><button onClick={() => setEjercicio(2)}>Ejercicio 2</button></li>
        <li><button onClick={() => setEjercicio(3)}>Ejercicio 3</button></li>
        <li><button onClick={() => setEjercicio(4)}>Ejercicio 4</button></li>
        <li><button onClick={() => setEjercicio(5)}>Ejercicio 5</button></li>
        <li><button onClick={() => setEjercicio(6)}>Ejercicio 6</button></li>
        <li><button onClick={() => setEjercicio(7)}>Ejercicio 7</button></li>
        <li><button onClick={() => setEjercicio(8)}>Ejercicio 8</button></li>
        <li><button onClick={() => setEjercicio(9)}>Ejercicio 9</button></li>
      </ul>

      <hr />

      {/* RENDERIZADO DE EJERCICIOS */}
      {ejercicio === 1 && <Ej1Color />}
      {ejercicio === 2 && <Ej2Contador />}
      {ejercicio === 3 && <Ej3Lista />}
      {ejercicio === 4 && <Ej4Filtro />}
      {ejercicio === 5 && <Ej5Calculadora />}
      {ejercicio === 6 && <Ej6Temporizador />}
      {ejercicio === 7 && <Ej7Password />}
      {ejercicio === 8 && <Ej8Texto />}
      {ejercicio === 9 && <Ej9Tareas />}
    </div>
  );
}
