import Image from "next/image";
import { notFound } from "next/navigation";

import { obtenerPokemon } from "@/lib/pokeapi";
import { formatearNumero } from "@/lib/formato";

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
    <div>
      <h1 className="mb-6 text-3xl font-bold capitalize">
        {formatearNumero(pokemon.id)} {pokemon.name}
      </h1>

      <div className="rounded-lg border border-gray-200 p-6">
        {/* Imagen oficial */}
        {imagen && (
            <Image
            src={imagen}
            alt={pokemon.name}
            width={300}
            height={300}
            priority
            className="mx-auto"
            />
        )}

        {/* Tipos */}
        <div className="my-6 flex flex-wrap gap-2">
          {pokemon.types.map((tipo) => (
            <span
              key={tipo.type.name}
              className="rounded bg-gray-200 px-3 py-1 text-sm capitalize text-gray-900"
            >
              {tipo.type.name}
            </span>
          ))}
        </div>

        {/* Altura y peso */}
        <div className="mb-6 flex gap-8">
          <p>
            <strong>Altura:</strong> {pokemon.height / 10} m
          </p>

          <p>
            <strong>Peso:</strong> {pokemon.weight / 10} kg
          </p>
        </div>

        {/* Estadísticas */}
        <h2 className="mb-3 text-xl font-bold">
          Estadísticas
        </h2>

        <ul className="space-y-2">
          {pokemon.stats.map((estadistica) => (
            <li
              key={estadistica.stat.name}
              className="flex justify-between border-b border-gray-200 py-2"
            >
              <span className="capitalize">
                {estadistica.stat.name}
              </span>

              <span className="font-semibold">
                {estadistica.base_stat}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
