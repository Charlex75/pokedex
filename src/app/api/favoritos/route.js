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

  if (!validarNombre(datos?.nombre)) {
    return Response.json(
      { error: "Falta el nombre del Pokémon" },
      { status: 400 }
    );
  }

  const nombre = datos.nombre.trim().toLowerCase();

  if (!(await obtenerPokemon(nombre))) {
    return Response.json(
      { error: "Ese Pokémon no existe" },
      { status: 404 }
    );
  }

  if (favoritos.includes(nombre)) {
    return Response.json(
      { error: "El Pokémon ya está en favoritos" },
      { status: 409 }
    );
  }

  favoritos.push(nombre);

  return Response.json(
    { nombre },
    { status: 201 }
  );
}

// Quitar un Pokémon de favoritos
export async function DELETE(request) {
  let datos;

  try {
    datos = await request.json();
  } catch {
    return Response.json(
      { error: "JSON no válido" },
      { status: 400 }
    );
  }

  if (!validarNombre(datos?.nombre)) {
    return Response.json(
      { error: "Falta el nombre del Pokémon" },
      { status: 400 }
    );
  }

  const nombre = datos.nombre.trim().toLowerCase();

  const posicion = favoritos.indexOf(nombre);

  if (posicion === -1) {
    return Response.json(
      { error: "Ese Pokémon no está en favoritos" },
      { status: 404 }
    );
  }

  favoritos.splice(posicion, 1);

  return Response.json(
    { nombre },
    { status: 200 }
  );
}
