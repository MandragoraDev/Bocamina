export const PALETAS = {
  azurita: ["#0a1440", "#1b2fd0", "#1f8fe0", "#38d0b4", "#dcf5b0", "#ff7aa8"],
  malaquita: ["#03261f", "#0a6b55", "#17b38c", "#a6e8a0", "#f4f0a0", "#2a49ff"],
  rosa: ["#3a0a35", "#a3206f", "#ff5f96", "#ffb3b0", "#e9f0d0", "#22b8b0"],
  azufre: ["#2b2a08", "#7f8410", "#d8d62c", "#f6f2a4", "#9fe0d8", "#1b4fd0"],
  plomo: ["#101418", "#37424c", "#7d8f9a", "#cfd8d4", "#ffd0dc", "#ff4f8b"],
  cobre: ["#06282e", "#0b7f8c", "#45c8c0", "#c9efe0", "#ffc2a0", "#d2386a"],
} as const;

export type Paleta = keyof typeof PALETAS;
export type Anillo = { puntos: string; giro: number; colores: [string, string, string] };
export type Roca = { cx: number; cy: number; anillos: Anillo[] };

/** Radio de un anillo según lo cerca que está: 0 es el fondo, `cantidad` ya salió de la pantalla. */
export const radio = (cerca: number, cantidad: number) => 6 * Math.pow(33, cerca / cantidad) * Math.min(1, cerca);

/** Centro del anillo: los del fondo están más desviados que los de afuera. */
export const desvio = (cerca: number, cantidad: number) => 1 - cerca / cantidad;

/** Números "al azar" que siempre salen iguales para el mismo texto. */
export function azar(semilla: string) {
  let h = 2166136261;
  for (const letra of semilla) h = Math.imul(h ^ letra.charCodeAt(0), 16777619);
  return () => {
    h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) | 0;
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  };
}

function mezclar(a: string, b: string, t: number) {
  const canal = (i: number) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t);
  return "#" + [1, 3, 5].map((i) => canal(i).toString(16).padStart(2, "0")).join("");
}

/** Capas de roca, de afuera hacia el fondo. Cada semilla cava un túnel distinto. */
export function cavarTunel(semilla: string, paleta: Paleta, cantidad = 11): Roca {
  const r = azar(semilla);
  const colores = PALETAS[paleta];
  const lados = 12 + Math.floor(r() * 7);
  const base = Array.from({ length: lados }, () => 0.72 + r() * 0.5);
  const cx = (r() - 0.5) * 22;
  const cy = (r() - 0.5) * 18 - 6;
  const color = (v: number) => {
    const p = Math.max(0, Math.min(0.999, v)) * (colores.length - 1);
    const i = Math.floor(p);
    return mezclar(colores[i], colores[i + 1], p - i);
  };
  // Del color claro del fondo al oscuro de afuera, y de vuelta: así el ciclo no tiene cortes.
  const vuelta = Math.round(cantidad * 0.74);
  const anillos = Array.from({ length: cantidad }, (_, i): Anillo => {
    const cerca = cantidad - 1 - i;
    const t = cerca < vuelta ? 1 - cerca / vuelta : (cerca - vuelta) / (cantidad - vuelta);
    const puntos = base
      .map((b, j) => {
        const angulo = ((j + (r() - 0.5) * 0.55) / lados) * 6.283;
        const q = b + (r() - 0.5) * 0.26;
        return `${(Math.cos(angulo) * q).toFixed(3)},${(Math.sin(angulo) * q).toFixed(3)}`;
      })
      .join(" ");
    return {
      puntos,
      giro: Math.floor(r() * 70 + 20),
      colores: [mezclar(color(t - 0.14), "#000000", 0.5), color(t), color(t + 0.2)],
    };
  });
  return { cx: Number(cx.toFixed(1)), cy: Number(cy.toFixed(1)), anillos };
}

/** Recorte irregular para los retratos de DJs. */
export function recorte(semilla: string) {
  const r = azar(semilla + "c");
  const v = () => Number((r() * 9).toFixed(1));
  const m = () => Number((40 + r() * 20).toFixed(1));
  return `polygon(${v()}% ${v()}%,${m()}% 0,${100 - v()}% ${v()}%,100% ${m()}%,${100 - v()}% ${100 - v()}%,${m()}% 100%,${v()}% ${100 - v()}%,0 ${m()}%)`;
}
