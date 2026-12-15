// Nombre en español y colores de cada tipo.
// Las clases van escritas enteras para que Tailwind las detecte.
export const TIPOS = {
  normal: { nombre: "Normal", clase: "bg-stone-500 text-white" },
  fire: { nombre: "Fuego", clase: "bg-orange-700 text-white" },
  water: { nombre: "Agua", clase: "bg-blue-600 text-white" },
  grass: { nombre: "Planta", clase: "bg-green-700 text-white" },
  electric: { nombre: "Eléctrico", clase: "bg-yellow-400 text-zinc-900" },
  ice: { nombre: "Hielo", clase: "bg-cyan-300 text-zinc-900" },
  fighting: { nombre: "Lucha", clase: "bg-red-800 text-white" },
  poison: { nombre: "Veneno", clase: "bg-purple-600 text-white" },
  ground: { nombre: "Tierra", clase: "bg-amber-700 text-white" },
  flying: { nombre: "Volador", clase: "bg-indigo-600 text-white" },
  psychic: { nombre: "Psíquico", clase: "bg-pink-700 text-white" },
  bug: { nombre: "Bicho", clase: "bg-lime-700 text-white" },
  rock: { nombre: "Roca", clase: "bg-yellow-800 text-white" },
  ghost: { nombre: "Fantasma", clase: "bg-violet-800 text-white" },
  dragon: { nombre: "Dragón", clase: "bg-indigo-800 text-white" },
  dark: { nombre: "Siniestro", clase: "bg-zinc-800 text-white" },
  steel: { nombre: "Acero", clase: "bg-slate-600 text-white" },
  fairy: { nombre: "Hada", clase: "bg-pink-300 text-zinc-900" },
};

// Nombre en español de cada estadística
export const ESTADISTICAS = {
  hp: "PS",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "At. especial",
  "special-defense": "Def. especial",
  speed: "Velocidad",
};
