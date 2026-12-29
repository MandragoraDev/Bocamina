import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BotonDemo } from "@/componentes/boton-demo";
import { Apartado, Ficha, ListaEnlaces, Titular } from "@/componentes/ficha";
import { Flyer } from "@/componentes/flyer";
import { BotonSet } from "@/componentes/sonido";
import { buscarDj } from "@/datos/djs";
import { proximosEventos } from "@/datos/eventos";
import { fechaCorta } from "@/lib/fechas";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dj = buscarDj((await params).id);
  return dj ? { title: dj.nombre, description: `${dj.nombre}, ${dj.estilo.toLowerCase()} desde ${dj.ciudad}. Perfil de ejemplo.` } : {};
}

export default async function PaginaDj({ params }: Props) {
  await connection();
  const dj = buscarDj((await params).id);
  if (!dj) notFound();
  // eslint-disable-next-line react-hooks/purity -- la página se genera en cada visita
  const fechas = proximosEventos(Date.now()).filter((e) => e.djs.includes(dj.id));

  return (
    <Ficha
      volver={{ href: "/djs", texto: "Ver todos los DJs" }}
      imagen={<Flyer id={`dj-${dj.id}`} paleta={dj.paleta} velocidad={0.45} className="size-full" />}
    >
      <Titular>{dj.nombre}</Titular>
      <p className="font-bold">
        {dj.estilo}, {dj.ciudad}
      </p>
      <p className="mt-2.5 max-w-[52ch]">{dj.bio}</p>
      <Apartado>Escuchar</Apartado>
      <BotonSet id={dj.id} dj={dj.nombre} set={dj.set} bpm={dj.bpm} />
      <p className="mt-2.5 text-[15px] text-tinta-suave">Ritmo generado por la propia web. Con DJs reales iría su set de SoundCloud o YouTube.</p>
      <Apartado>Próximas fechas</Apartado>
      <ListaEnlaces
        items={fechas.map((e) => ({ href: `/evento/${e.id}`, nombre: e.nombre, detalle: `${fechaCorta(e.fecha)}, ${e.ciudad}` }))}
      />
      <Apartado>Redes</Apartado>
      <div className="flex flex-wrap gap-x-[22px]">
        {["Instagram", "SoundCloud", "YouTube"].map((red) => (
          <BotonDemo key={red} className="min-h-11 font-medium underline" mensaje={`Aquí se abriría su ${red}. Este perfil es inventado.`}>
            {red}
          </BotonDemo>
        ))}
      </div>
    </Ficha>
  );
}
