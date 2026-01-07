import { useEffect, useState } from "react";

export default function Ej9Tareas() {
  const [texto, setTexto] = useState("");
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem("tareas");
    return guardadas ? JSON.parse(guardadas) : [];
  });

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  function agregar() {
    const valor = texto.trim();
    if (!valor) return;

    setTareas([...tareas, { texto: valor, completada: false }]);
    setTexto("");
  }

  function toggle(index) {
    setTareas(
      tareas.map((t, i) =>
        i === index ? { ...t, completada: !t.completada } : t
      )
    );
  }

  function eliminar(index) {
    setTareas(tareas.filter((_, i) => i !== index));
  }

  function limpiarCompletadas() {
    setTareas(tareas.filter((t) => !t.completada));
  }

  return (
    <div>
      <h2>Ejercicio 9 -  Lista de tareas guardadas en LocalStorage</h2>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={agregar}>Agregar</button>
      <button onClick={limpiarCompletadas}>
        Eliminar tareas completadas
      </button>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index} style={{ marginBottom: "8px" }}>
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => toggle(index)}
            />

            <span
              style={{
                marginLeft: "8px",
                textDecoration: tarea.completada
                  ? "line-through"
                  : "none",
              }}
            >
              {tarea.texto}
            </span>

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
