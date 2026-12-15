import Link from "next/link";

export default function PokemonNoEncontrado() {
  return (
    <div className="py-12 text-center">
      <h1 className="mb-4 text-3xl font-bold">
        Ese Pokémon no existe
      </h1>

      <p className="mb-6">
        No hemos encontrado el Pokémon que buscas.
      </p>

      <Link
        href="/"
        className="text-blue-600 underline"
      >
        Volver a la lista
      </Link>
    </div>
  );
}
