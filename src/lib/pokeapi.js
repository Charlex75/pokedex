export async function obtenerListaPokemon() {
  const respuesta = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=151"
  );

  if (!respuesta.ok) {
    throw new Error("No se pudo cargar la lista de Pokémon");
  }

  const datos = await respuesta.json();

  return datos.results;
}
