import "server-only";
import { instanteBolivia } from "@/lib/fechas";
import { buscarEvento } from "./eventos";

// Este archivo nunca debe importarse desde un componente de cliente.
const LUGARES: Record<string, string> = {
  "sin-luz": "Depósito de ejemplo, portón azul",
  "tercer-turno": "Taller de ejemplo, detrás de la estación",
  polvo: "Cancha de ejemplo, entrada por el canal",
};

export type EstadoLugar = { estado: "oculto"; faltaMs: number } | { estado: "revelado"; lugar: string };

/** Devuelve null si el evento no existe o no tiene lugar secreto. */
export function consultarLugar(id: string, ahora: number): EstadoLugar | null {
  const evento = buscarEvento(id, ahora);
  const lugar = LUGARES[id];
  if (!evento?.revelaA || !lugar) return null;
  const faltaMs = instanteBolivia(evento.fecha, evento.revelaA) - ahora;
  return faltaMs > 0 ? { estado: "oculto", faltaMs } : { estado: "revelado", lugar };
}
