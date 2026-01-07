import { useEffect, useState } from "react";

export default function Ej6Temporizador() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;

    const intervalo = setInterval(() => {
      setSegundos((s) => s + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [activo]);

  function resetear() {
    setActivo(false);
    setSegundos(0);
  }

  // Cálculo de tiempo
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const seg = segundos % 60;

  return (
    <div>
      <h2>Ejercicio 6 - Temporizador con inicio, pausa y reinicio</h2>

      <p>
        Tiempo:{" "}
        {String(horas).padStart(2, "0")}:
        {String(minutos).padStart(2, "0")}:
        {String(seg).padStart(2, "0")}
      </p>

      <button onClick={() => setActivo(true)}>Iniciar</button>
      <button onClick={() => setActivo(false)}>Pausar</button>
      <button onClick={resetear}>Volver a empezar</button>
    </div>
  );
}
