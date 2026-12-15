import Link from "next/link";

export default function Cabecera() {
  return (
    <header className="bg-pokedex text-white shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 text-2xl font-bold">
          {/* Lente azul de la Pokédex (decorativa) */}
          <span
            aria-hidden="true"
            className="size-8 rounded-full border-4 border-white bg-lente shadow-inner"
          />
          Pokédex
        </Link>

        <Link
          href="/favoritos"
          className="rounded-full bg-white/15 px-4 py-2 font-semibold hover:bg-white/25"
        >
          ★ Favoritos
        </Link>
      </nav>
    </header>
  );
}
