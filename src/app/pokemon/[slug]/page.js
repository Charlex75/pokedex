import Image from "next/image";
import { notFound } from "next/navigation";

import { obtenerPokemon } from "@/lib/pokeapi";
import { formatearNumero } from "@/lib/formato";
import { TIPOS, ESTADISTICAS } from "@/lib/traducciones";
import BotonFavorito from "@/components/BotonFavorito";

// Valor máximo que puede tener una estadística base (sirve para el ancho de las barras)
const ESTADISTICA_MAXIMA = 255;

export async function generateMetadata({ params }) {
  const { slug } = await params;

  return {
    title: slug,
  };
}

export default async function PaginaPokemon({ params }) {
  const { slug } = await params;
  const pokemon = await obtenerPokemon(slug);

  if (!pokemon) {
    notFound();
  }

  const imagen =
    pokemon.sprites.other["official-artwork"].front_default;

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md">
      {/* Número, nombre y botón de favoritos */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-pokedex px-6 py-5 text-white">
        <h1 className="text-3xl font-bold capitalize">
          <span className="mr-3 font-mono text-xl text-white/80">
            {formatearNumero(pokemon.id)}
          </span>
          {pokemon.name}
        </h1>

        <BotonFavorito nombre={pokemon.name} />
      </div>

      <div className="grid gap-8 p-6 md:grid-cols-2">
        {/* Imagen oficial */}
        <div className="flex items-center justify-center rounded-xl bg-zinc-100 p-4">
          {imagen && (
            <Image
              src={imagen}
              alt={pokemon.name}
              width={300}
              height={300}
              priority
            />
          )}
        </div>

        <div>
          {/* Tipos */}
          <ul className="flex flex-wrap gap-2">
            {pokemon.types.map((tipo) => {
              const datosTipo = TIPOS[tipo.type.name];

              return (
                <li
                  key={tipo.type.name}
                  className={`rounded-full px-4 py-1 text-sm font-semibold ${datosTipo.clase}`}
                >
                  {datosTipo.nombre}
                </li>
              );
            })}
          </ul>

          {/* Altura y peso */}
          <dl className="my-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-zinc-100 p-4">
              <dt className="text-sm text-zinc-600">Altura</dt>
              <dd className="text-xl font-bold">{pokemon.height / 10} m</dd>
            </div>

            <div className="rounded-xl bg-zinc-100 p-4">
              <dt className="text-sm text-zinc-600">Peso</dt>
              <dd className="text-xl font-bold">{pokemon.weight / 10} kg</dd>
            </div>
          </dl>

          {/* Estadísticas */}
          <h2 className="mb-3 text-xl font-bold">Estadísticas</h2>

          <ul className="space-y-3">
            {pokemon.stats.map((estadistica) => (
              <li key={estadistica.stat.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{ESTADISTICAS[estadistica.stat.name]}</span>
                  <span className="font-semibold">{estadistica.base_stat}</span>
                </div>

                {/* Barra decorativa: el número ya está escrito encima */}
                <div aria-hidden="true" className="h-2 rounded-full bg-zinc-200">
                  <div
                    className="h-2 rounded-full bg-pokedex"
                    style={{
                      width: `${(estadistica.base_stat / ESTADISTICA_MAXIMA) * 100}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
