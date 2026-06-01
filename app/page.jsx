"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    setError("");

    if (!correo || !clave) {
      setError("Todos los campos son obligatorios");
      return;
    }

    try {
      const respuesta = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          correo,
          clave,
        }),
      });

      const datos = await respuesta.json();

      if (datos.ok) {
        router.push("/empleados");
      } else {
        setError(datos.mensaje);
      }
    } catch (error) {
      setError("Error al conectar con el servidor");
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        
        <div className="text-center mb-4">
          <h2>👨‍💼 Sistema Empleados</h2>
        </div>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={iniciarSesion}>

          <div className="mb-3">
            <label className="form-label">
              Correo Electrónico
            </label>

            <input
              type="email"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Contraseña
            </label>

            <input
              type="password"
              className="form-control"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Ingresar
          </button>

        </form>
      </div>
    </div>
  );
}