"use client";

import { useState } from "react";

export default function BotonFavorito({ nombre }) {
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);

  async function anadir() {
    setGuardando(true);
    setMensaje("");

    try {
      const respuesta = await fetch("/api/favoritos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre }),
      });

      if (respuesta.status === 201) {
        setMensaje("Añadido a favoritos");
      } else {
        const datos = await respuesta.json();
        setMensaje(datos.error);
      }
    } catch {
      setMensaje("No se pudo conectar con el servidor");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={anadir}
        disabled={guardando}
        className="rounded-full bg-white px-5 py-2 font-semibold text-pokedex shadow hover:bg-zinc-100 disabled:opacity-60"
      >
        {guardando ? "Guardando…" : "★ Añadir a favoritos"}
      </button>

      {mensaje && (
        <p role="status" className="mt-2 text-sm text-white">
          {mensaje}
        </p>
      )}
    </div>
  );
}
