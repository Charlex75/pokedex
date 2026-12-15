export default function Loading() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      {/* Círculo giratorio con los colores de la Pokédex */}
      <span
        aria-hidden="true"
        className="size-12 rounded-full border-4 border-zinc-300 border-t-pokedex motion-safe:animate-spin"
      />

      <p className="text-lg text-zinc-600">
        Cargando Pokémon…
      </p>
    </main>
  );
}
