import { useState } from "react";

export default function Ej7Password() {
  const [longitud, setLongitud] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function generarPassword() {
    const n = Number(longitud);

    if (!longitud || Number.isNaN(n) || n < 4) {
      setError("La longitud debe ser mayor o igual a 4.");
      setPassword("");
      return;
    }

    setError("");

    const caracteres =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let nueva = "";

    for (let i = 0; i < n; i++) {
      const random = Math.floor(Math.random() * caracteres.length);
      nueva += caracteres[random];
    }

    setPassword(nueva);
  }

  function resetear() {
    setLongitud("");
    setPassword("");
    setError("");
  }

  return (
    <div>
      <h2> Generador de contraseñas aleatorias</h2>

      <label>
        Longitud:
        <input
          type="number"
          min="0"
          value={longitud}
          onChange={(e) => setLongitud(e.target.value)}
          placeholder="Ej: 10"
          style={{ marginLeft: "8px" }}
        />
      </label>

      <div style={{ marginTop: "10px" }}>
        <button onClick={generarPassword}>Generar contraseña</button>
        <button onClick={resetear} style={{ marginLeft: "10px" }}>
          Volver a empezar
        </button>
      </div>

      {error && <p style={{ marginTop: "10px" }}>{error}</p>}

      {!error && password && (
        <p style={{ marginTop: "10px" }}>Contraseña: {password}</p>
      )}
    </div>
  );
}
