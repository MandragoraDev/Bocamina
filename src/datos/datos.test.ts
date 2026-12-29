import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/eventos/[id]/lugar/route";
import { hoyBolivia } from "@/lib/fechas";
import { buscarDj } from "./djs";
import { proximosEventos } from "./eventos";
import { consultarLugar } from "./lugares-secretos";

const bo = (texto: string) => Date.parse(`${texto}-04:00`);

describe("agenda", () => {
  it("nunca tiene fechas pasadas y siempre sale en orden", () => {
    for (let dia = 0; dia < 400; dia++) {
      const ahora = bo("2026-12-29T03:00:00") + dia * 86_400_000;
      const fechas = proximosEventos(ahora).map((e) => e.fecha);
      expect(fechas[0]).toBe(hoyBolivia(ahora));
      expect(fechas).toEqual([...fechas].sort());
      expect(new Set(fechas).size).toBe(fechas.length);
    }
  });

  it("solo nombra DJs que existen", () => {
    for (const evento of proximosEventos(Date.now())) for (const id of evento.djs) expect(buscarDj(id), id).toBeDefined();
  });

  it("cada evento tiene lugar público o secreto, nunca ambos", () => {
    for (const evento of proximosEventos(Date.now())) {
      expect(Boolean(evento.lugar)).toBe(!evento.revelaA);
      expect(Boolean(consultarLugar(evento.id, Date.now()))).toBe(Boolean(evento.revelaA));
    }
  });
});

describe("lugar secreto", () => {
  it("no entrega el lugar antes de la hora", () => {
    expect(consultarLugar("sin-luz", bo("2027-01-09T11:59:59"))).toEqual({ estado: "oculto", faltaMs: 1000 });
  });

  it("lo entrega desde la hora exacta hasta que termina la fiesta", () => {
    expect(consultarLugar("sin-luz", bo("2027-01-09T12:00:00"))?.estado).toBe("revelado");
    expect(consultarLugar("sin-luz", bo("2027-01-10T04:00:00"))?.estado).toBe("revelado");
    expect(consultarLugar("sin-luz", bo("2027-01-10T06:00:00"))?.estado).toBe("oculto");
  });

  it("la ruta no filtra el lugar oculto ni permite guardarlo en caché", async () => {
    const pedir = (id: string) => GET(new Request("http://localhost"), { params: Promise.resolve({ id }) });
    const oculto = await pedir("polvo");
    expect(oculto.headers.get("cache-control")).toBe("no-store");
    expect(Object.keys(await oculto.json()).sort()).toEqual(["estado", "faltaMs"]);
    expect((await pedir("hormigon")).status).toBe(404);
    expect((await pedir("no-existe")).status).toBe(404);
  });
});
