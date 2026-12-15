export function validarNombre(nombre) {
  return typeof nombre === "string" && nombre.trim() !== "";
}
