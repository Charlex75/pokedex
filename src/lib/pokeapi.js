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

// URL de la imagen pequeña de un Pokémon a partir de su número
export function urlSprite(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export async function obtenerPokemon(nombre) {
  const respuesta = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`
  );

  if (respuesta.status === 404) {
    return null;
  }

  if (!respuesta.ok) {
    throw new Error("No se pudo cargar el Pokémon");
  }

  return respuesta.json();
}
