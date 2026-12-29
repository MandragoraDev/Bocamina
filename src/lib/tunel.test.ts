import { describe, expect, it } from "vitest";
import { cavarTunel } from "./tunel";

describe("túnel", () => {
  it("es igual para el mismo nombre y distinto para otro", () => {
    expect(cavarTunel("Polvo", "azufre")).toEqual(cavarTunel("Polvo", "azufre"));
    expect(cavarTunel("Polvo", "azufre")).not.toEqual(cavarTunel("Hormigón", "azufre"));
  });

  it("acepta cualquier texto del formulario", () => {
    for (const nombre of ["", "🔥", "Ñ".repeat(28)]) {
      const anillos = cavarTunel(nombre, "rosa", 9);
      expect(anillos).toHaveLength(9);
      expect(JSON.stringify(anillos)).not.toMatch(/NaN|null/);
    }
  });
});
