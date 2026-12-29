// Bolivia está siempre en UTC-4, sin horario de verano.
const HORA = 3_600_000;
const DIA = 24 * HORA;

/** "hoy", o el primer viernes (5) o sábado (6) desde dentro de tres días, más algunas semanas. */
export type Regla = "hoy" | { dia: 5 | 6; semana: number };

const aIso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** El día de fiesta cambia a las 06:00: a las 3 de la mañana todavía es "anoche". */
export const hoyBolivia = (ahora: number) => aIso(ahora - 4 * HORA - 6 * HORA);

export function fechaDeRegla(regla: Regla, ahora: number) {
  const hoy = hoyBolivia(ahora);
  if (regla === "hoy") return hoy;
  const desde = Date.parse(hoy) + 3 * DIA;
  const faltan = (regla.dia - new Date(desde).getUTCDay() + 7) % 7;
  return aIso(desde + (faltan + regla.semana * 7) * DIA);
}

export const instanteBolivia = (fecha: string, hora: string) => Date.parse(`${fecha}T${hora}:00-04:00`);

const formato = (fecha: string, opciones: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("es", { ...opciones, timeZone: "UTC" }).format(new Date(fecha));

export const diaNumero = (fecha: string) => String(Number(fecha.slice(8)));
export const mes = (fecha: string) => formato(fecha, { month: "long" });
export const diaSemana = (fecha: string) => formato(fecha, { weekday: "long" });
export const fechaCorta = (fecha: string) => `${diaNumero(fecha)} de ${mes(fecha)}`;
export const fechaLarga = (fecha: string) => `${diaSemana(fecha)} ${fechaCorta(fecha)}`;

export function cuentaAtras(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const dias = Math.floor(total / 86400);
  const horas = Math.floor((total % 86400) / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  if (dias) return `${dias} d ${horas} h`;
  if (horas) return `${horas} h ${minutos} min`;
  return `${minutos} min ${total % 60} s`;
}
