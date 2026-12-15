import ListaFavoritos from "@/components/ListaFavoritos";

export const metadata = {
  title: "Favoritos",
};

export default function Favoritos() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold">
        ★ Favoritos
      </h1>

      <ListaFavoritos />
    </main>
  );
}
