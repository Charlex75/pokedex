import { describe, it, expect } from "vitest";
import { validarNombre } from "./validar";

describe("validarNombre", () => {
  it("acepta un nombre normal", () => {
    expect(validarNombre("pikachu")).toBe(true);
  });

  it("rechaza un texto vacío", () => {
    expect(validarNombre("")).toBe(false);
  });

  it("rechaza solo espacios", () => {
    expect(validarNombre("   ")).toBe(false);
  });

  it("rechaza un valor que no es texto", () => {
    expect(validarNombre(25)).toBe(false);
  });
});
