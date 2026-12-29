import type { Metadata } from "next";
import { connection } from "next/server";
import { Formulario } from "@/componentes/formulario";
import { hoyBolivia } from "@/lib/fechas";

export const metadata: Metadata = { title: "Publica tu fecha", description: "Formulario de ejemplo para proponer un evento sin crear cuenta." };

export default async function Publicar() {
  await connection();
  // eslint-disable-next-line react-hooks/purity -- la página se genera en cada visita
  return <Formulario hoy={hoyBolivia(Date.now())} />;
}
