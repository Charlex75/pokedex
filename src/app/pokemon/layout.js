import Link from "next/link";

export default function PokemonLayout({ children }) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-block font-semibold text-pokedex hover:underline"
      >
        ← Volver a la lista
      </Link>

      {children}
    </main>
  );
}
