import { describe, expect, it } from "vitest";
import { cuentaAtras, fechaDeRegla, fechaLarga, hoyBolivia, instanteBolivia } from "./fechas";

const bo = (texto: string) => Date.parse(`${texto}-04:00`);

describe("fechas", () => {
  it("cambia de día a las 06:00 de Bolivia, no a medianoche", () => {
    expect(hoyBolivia(bo("2027-01-10T05:59:59"))).toBe("2027-01-09");
    expect(hoyBolivia(bo("2027-01-10T06:00:00"))).toBe("2027-01-10");
  });

  it("encuentra el sábado siguiente con al menos tres días de margen", () => {
    expect(fechaDeRegla({ dia: 6, semana: 0 }, bo("2026-12-29T12:00:00"))).toBe("2027-01-02");
    expect(fechaDeRegla({ dia: 6, semana: 0 }, bo("2026-12-31T12:00:00"))).toBe("2027-01-09");
    expect(fechaDeRegla({ dia: 5, semana: 3 }, bo("2026-12-29T12:00:00"))).toBe("2027-01-22");
  });

  it("escribe la fecha en español", () => {
    expect(fechaLarga("2027-01-09")).toBe("sábado 9 de enero");
  });

  it("interpreta las horas en Bolivia", () => {
    expect(new Date(instanteBolivia("2027-01-09", "12:00")).toISOString()).toBe("2027-01-09T16:00:00.000Z");
  });

  it("resume la cuenta atrás", () => {
    expect(cuentaAtras(90_061_000)).toBe("1 d 1 h");
    expect(cuentaAtras(3_660_000)).toBe("1 h 1 min");
    expect(cuentaAtras(61_000)).toBe("1 min 1 s");
    expect(cuentaAtras(-5)).toBe("0 min 0 s");
  });
});
