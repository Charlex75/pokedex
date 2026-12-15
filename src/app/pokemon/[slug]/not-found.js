import Link from "next/link";

export default function PokemonNoEncontrado() {
  return (
    <div className="rounded-2xl bg-white px-6 py-12 text-center shadow-md">
      <p aria-hidden="true" className="mb-4 text-6xl font-bold text-pokedex">
        ?
      </p>

      <h1 className="mb-4 text-3xl font-bold">
        Ese Pokémon no existe
      </h1>

      <p className="mb-6 text-zinc-600">
        No hemos encontrado el Pokémon que buscas.
      </p>

      <Link
        href="/"
        className="inline-block rounded-full bg-pokedex px-6 py-3 font-semibold text-white hover:bg-pokedex-oscuro"
      >
        Volver a la lista
      </Link>
    </div>
  );
}
