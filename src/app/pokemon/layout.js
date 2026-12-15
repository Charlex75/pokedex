import Link from "next/link";

export default function PokemonLayout({ children }) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 p-6">
      <Link
        href="/"
        className="mb-6 inline-block text-blue-600 hover:underline"
      >
        ← Volver a la lista
      </Link>

      {children}
    </main>
  );
}
