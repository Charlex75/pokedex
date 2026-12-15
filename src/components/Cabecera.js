import Link from "next/link";

export default function Cabecera() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Pokédex
        </Link>

        <Link
          href="/favoritos"
          className="text-gray-700 hover:text-blue-600"
        >
          Favoritos
        </Link>
      </nav>
    </header>
  );
}
