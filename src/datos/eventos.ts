import { fechaDeRegla, type Regla } from "@/lib/fechas";
import type { Paleta } from "@/lib/tunel";

export const CIUDADES = ["Cochabamba", "La Paz", "Santa Cruz", "Oruro"] as const;
export type Ciudad = (typeof CIUDADES)[number];

type EventoBase = {
  id: string;
  nombre: string;
  cuando: Regla;
  horario: string;
  ciudad: Ciudad;
  precio: string;
  paleta: Paleta;
  djs: string[];
  /** Solo para lugares públicos. Los secretos están en lugares-secretos.ts. */
  lugar?: string;
  /** Hora de Bolivia, el mismo día, en que se revela un lugar secreto. */
  revelaA?: string;
};

export type Evento = Omit<EventoBase, "cuando"> & { fecha: string };

// Todos inventados para el concepto.
const EVENTOS: EventoBase[] = [
  { id: "sin-luz", nombre: "Sin luz", cuando: "hoy", horario: "23:00 a 05:00", ciudad: "La Paz", revelaA: "12:00", precio: "Bs 40", paleta: "rosa", djs: ["cal-viva", "ruido-manso"] },
  { id: "hormigon", nombre: "Hormigón", cuando: { dia: 6, semana: 0 }, horario: "22:00 a 06:00", ciudad: "Cochabamba", lugar: "Galpón de ejemplo, zona sur", precio: "Bs 50", paleta: "azurita", djs: ["grisu", "zinc-doble", "cal-viva"] },
  { id: "carga-pesada", nombre: "Carga pesada", cuando: { dia: 6, semana: 1 }, horario: "21:00 a 05:00", ciudad: "Santa Cruz", lugar: "Terraza de ejemplo, segundo anillo", precio: "Bs 60", paleta: "malaquita", djs: ["planta-baja", "estano"] },
  { id: "tercer-turno", nombre: "Tercer turno", cuando: { dia: 6, semana: 2 }, horario: "22:00 a 06:00", ciudad: "Oruro", revelaA: "17:00", precio: "Bs 30", paleta: "plomo", djs: ["estano", "grisu", "ruido-manso"] },
  { id: "polvo", nombre: "Polvo", cuando: { dia: 5, semana: 3 }, horario: "22:00 a 05:00", ciudad: "Cochabamba", revelaA: "19:00", precio: "Bs 45", paleta: "azufre", djs: ["ruido-manso", "zinc-doble"] },
  { id: "oxido-lento", nombre: "Óxido lento", cuando: { dia: 6, semana: 5 }, horario: "20:00 a 04:00", ciudad: "La Paz", lugar: "Patio de ejemplo, Sopocachi", precio: "Entrada libre", paleta: "cobre", djs: ["planta-baja", "cal-viva", "zinc-doble"] },
];

export function proximosEventos(ahora: number): Evento[] {
  return EVENTOS.map(({ cuando, ...evento }) => ({ ...evento, fecha: fechaDeRegla(cuando, ahora) })).sort((a, b) =>
    a.fecha.localeCompare(b.fecha),
  );
}

export const buscarEvento = (id: string, ahora: number) => proximosEventos(ahora).find((evento) => evento.id === id);
