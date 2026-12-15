import { describe, it, expect } from "vitest";
import { formatearNumero } from "./formato";

describe("formatearNumero", () => {
  it("añade dos ceros al número 1", () => {
    expect(formatearNumero(1)).toBe("#001");
  });

  it("añade un cero al número 25", () => {
    expect(formatearNumero(25)).toBe("#025");
  });

  it("mantiene el número 151 sin añadir ceros", () => {
    expect(formatearNumero(151)).toBe("#151");
  });
});
