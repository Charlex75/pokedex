import { validarNombre } from "@/lib/validar";
import { obtenerPokemon } from "@/lib/pokeapi";

// Lista de favoritos guardada en memoria
const favoritos = [];

// Obtener todos los favoritos
export async function GET() {
  return Response.json(favoritos);
}

// Añadir un Pokémon a favoritos
export async function POST(request) {
  let datos;

  try {
    datos = await request.json();
  } catch {
    return Response.json(
      { error: "JSON no válido" },
      { status: 400 }
    );
  }

  // Comprobar el nombre
  if (!validarNombre(datos?.nombre)) {
    return Response.json(
      { error: "Falta el nombre del Pokémon" },
      { status: 400 }
    );
  }

  // Normalizar el nombre
  const nombre = datos.nombre.trim().toLowerCase();

  // Comprobar que el Pokémon existe
  if (!(await obtenerPokemon(nombre))) {
    return Response.json(
      { error: "Ese Pokémon no existe" },
      { status: 404 }
    );
  }

  // Evitar duplicados
  if (favoritos.includes(nombre)) {
    return Response.json(
      { error: "El Pokémon ya está en favoritos" },
      { status: 409 }
    );
  }

  // Guardar el favorito
  favoritos.push(nombre);

  return Response.json(
    { nombre },
    { status: 201 }
  );
}
