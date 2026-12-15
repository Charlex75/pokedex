"use client";

export default function Error({ retry }) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      <div className="rounded-2xl bg-white px-6 py-12 text-center shadow-md">
        <h1 className="mb-4 text-3xl font-bold">
          Ha ocurrido un error
        </h1>

        <p className="mb-6 text-zinc-600">
          No se han podido cargar los datos de Pokémon.
        </p>

        <button
          type="button"
          onClick={() => retry()}
          className="rounded-full bg-pokedex px-6 py-3 font-semibold text-white hover:bg-pokedex-oscuro"
        >
          Reintentar
        </button>
      </div>
    </main>
  );
}
