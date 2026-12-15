import Link from "next/link";
import { obtenerListaPokemon } from "@/lib/pokeapi";
import { formatearNumero } from "@/lib/formato";

export default async function Home() {
  const pokemons = await obtenerListaPokemon();

  return (
    <main className="flex-1 mx-auto w-full max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Pokédex
      </h1>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {pokemons.map((pokemon, indice) => (
          <li key={pokemon.name}>
            <Link
              href={`/pokemon/${pokemon.name}`}
              className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-100"
            >
              <p className="text-sm text-gray-500">
                {formatearNumero(indice + 1)}
              </p>

              <h2 className="mt-2 font-semibold capitalize">
                {pokemon.name}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
