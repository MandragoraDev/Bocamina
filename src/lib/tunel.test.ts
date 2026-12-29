import { describe, expect, it } from "vitest";
import { cavarTunel, radio } from "./tunel";

describe("túnel", () => {
  it("es igual para el mismo nombre y distinto para otro", () => {
    expect(cavarTunel("Polvo", "azufre")).toEqual(cavarTunel("Polvo", "azufre"));
    expect(cavarTunel("Polvo", "azufre")).not.toEqual(cavarTunel("Hormigón", "azufre"));
  });

  it("acepta cualquier texto del formulario", () => {
    for (const nombre of ["", "🔥", "Ñ".repeat(28)]) {
      const roca = cavarTunel(nombre, "rosa", 9);
      expect(roca.anillos).toHaveLength(9);
      expect(JSON.stringify(roca)).not.toMatch(/NaN|null/);
    }
  });

  it("los anillos nacen en el fondo y salen de la pantalla antes de reciclarse", () => {
    expect(radio(0, 11)).toBe(0);
    for (let cerca = 0; cerca < 11; cerca++) expect(radio(cerca + 1, 11)).toBeGreaterThan(radio(cerca, 11));
    // La esquina está a 71 y el lado más hundido de una roca mide 0.59 del radio.
    expect(radio(10, 11) * 0.59).toBeGreaterThan(71);
  });
});
