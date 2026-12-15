"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ListaFavoritos() {
  const [favoritos, setFavoritos] = useState(null);

  useEffect(() => {
    fetch("/api/favoritos")
      .then((respuesta) => respuesta.json())
      .then((datos) => setFavoritos(datos));
  }, []);

  if (favoritos === null) {
    return <p className="text-zinc-600">Cargando favoritos…</p>;
  }

  if (favoritos.length === 0) {
    return (
      <div className="rounded-2xl bg-white px-6 py-12 text-center shadow-md">
        <p className="mb-6 text-lg text-zinc-600">Aún no tienes favoritos</p>

        <Link
          href="/"
          className="inline-block rounded-full bg-pokedex px-6 py-3 font-semibold text-white hover:bg-pokedex-oscuro"
        >
          Ver la lista de Pokémon
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {favoritos.map((nombre) => (
        <li
          key={nombre}
          className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm"
        >
          <Link
            href={`/pokemon/${nombre}`}
            className="text-lg font-semibold capitalize hover:text-pokedex"
          >
            {nombre}
          </Link>

          {/* Aquí irá el botón «Quitar» */}
        </li>
      ))}
    </ul>
  );
}
