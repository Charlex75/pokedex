"use client";

export default function Error({ unstable_retry: retry }) {
  return (
    <main className="flex-1 p-8 text-center">
      <h1 className="mb-4 text-3xl font-bold">
        Ha ocurrido un error
      </h1>

      <p className="mb-6">
        No se han podido cargar los datos de Pokémon.
      </p>

      <button
        type="button"
        onClick={() => retry()}
        className="rounded bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Reintentar
      </button>
    </main>
  );
}
