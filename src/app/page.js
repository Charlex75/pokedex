import Image from "next/image";
import Link from "next/link";
import { obtenerListaPokemon, urlSprite } from "@/lib/pokeapi";
import { formatearNumero } from "@/lib/formato";

export default async function Home() {
  const pokemons = await obtenerListaPokemon();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold">Pokédex</h1>

      <p className="mt-2 mb-8 text-zinc-600">
        Los 151 Pokémon de Kanto. Pulsa uno para ver su ficha.
      </p>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {pokemons.map((pokemon, indice) => (
          <li key={pokemon.name}>
            <Link
              href={`/pokemon/${pokemon.name}`}
              className="group block rounded-xl border-2 border-transparent bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-pokedex hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Image
                src={urlSprite(indice + 1)}
                alt=""
                width={96}
                height={96}
                className="mx-auto"
              />

              <p className="font-mono text-sm text-zinc-500">
                {formatearNumero(indice + 1)}
              </p>

              <h2 className="mt-1 font-semibold capitalize group-hover:text-pokedex">
                {pokemon.name}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
