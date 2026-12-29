import type { Paleta } from "@/lib/tunel";

export type Dj = {
  id: string;
  nombre: string;
  ciudad: string;
  paleta: Paleta;
  bpm: number;
  estilo: string;
  bio: string;
  set: string;
};

// Todos inventados para el concepto.
export const DJS: Dj[] = [
  { id: "grisu", nombre: "Grisú", ciudad: "Cochabamba", paleta: "azurita", bpm: 142, estilo: "Techno industrial", bio: "Bombos secos, metal golpeado y pausas largas. Graba todo en una sola toma.", set: "Galería 4, en vivo" },
  { id: "cal-viva", nombre: "Cal Viva", ciudad: "La Paz", paleta: "rosa", bpm: 136, estilo: "Techno hipnótico", bio: "Sets lentos de armar y difíciles de soltar. Mezcla con vinilo y una caja de ritmos.", set: "Dos horas sin pausa" },
  { id: "estano", nombre: "Estaño", ciudad: "Oruro", paleta: "plomo", bpm: 150, estilo: "Hard techno", bio: "Empezó con equipos prestados en un garaje. Toca rápido y termina más rápido.", set: "Fundición" },
  { id: "planta-baja", nombre: "Planta Baja", ciudad: "Santa Cruz", paleta: "malaquita", bpm: 132, estilo: "Dub techno", bio: "Dúo de graves hondos y ecos húmedos, pensado para el principio de la noche.", set: "Calor de sótano" },
  { id: "zinc-doble", nombre: "Zinc Doble", ciudad: "Cochabamba", paleta: "cobre", bpm: 145, estilo: "Acid", bio: "Una línea ácida, muchas perillas y ningún plan previo.", set: "Acidez vol. 2" },
  { id: "ruido-manso", nombre: "Ruido Manso", ciudad: "La Paz", paleta: "azufre", bpm: 128, estilo: "Ambient y techno", bio: "Grabaciones de calle que se vuelven ritmo de a poco.", set: "Antes del amanecer" },
];

export const buscarDj = (id: string) => DJS.find((dj) => dj.id === id);
