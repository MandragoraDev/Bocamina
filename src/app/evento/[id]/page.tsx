import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BotonDemo } from "@/componentes/boton-demo";
import { Apartado, Ficha, ListaEnlaces, Titular } from "@/componentes/ficha";
import { Flyer } from "@/componentes/flyer";
import { LugarSecreto } from "@/componentes/lugar-secreto";
import { buscarDj } from "@/datos/djs";
import { buscarEvento } from "@/datos/eventos";
import { consultarLugar } from "@/datos/lugares-secretos";
import { fechaLarga, hoyBolivia } from "@/lib/fechas";

type Props = { params: Promise<{ id: string }> };

async function cargar({ params }: Props) {
  await connection();
  const { id } = await params;
  const ahora = Date.now();
  return { ahora, evento: buscarEvento(id, ahora) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { evento } = await cargar(props);
  if (!evento) return {};
  return { title: evento.nombre, description: `${evento.nombre}, ${fechaLarga(evento.fecha)} en ${evento.ciudad}. Evento de ejemplo.` };
}

export default async function PaginaEvento(props: Props) {
  const { ahora, evento } = await cargar(props);
  if (!evento) notFound();
  const estado = consultarLugar(evento.id, ahora);
  const esHoy = evento.fecha === hoyBolivia(ahora);
  const larga = fechaLarga(evento.fecha);
  const datos = [
    ["Fecha", larga[0].toUpperCase() + larga.slice(1)],
    ["Hora", evento.horario],
    ["Ciudad", evento.ciudad],
    ...(evento.lugar ? [["Lugar", evento.lugar]] : []),
    ["Precio", evento.precio],
  ];

  return (
    <Ficha volver={{ href: "/", texto: "Volver a la agenda" }} imagen={<Flyer id={evento.id} paleta={evento.paleta} velocidad={0.45} className="size-full" />}>
      <Titular>{evento.nombre}</Titular>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2">
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="contents">
            <dt className="text-tinta-suave">{nombre}</dt>
            <dd className="font-medium">{valor}</dd>
          </div>
        ))}
      </dl>
      {estado && (
        <LugarSecreto
          key={evento.fecha}
          eventoId={evento.id}
          cuando={`${esHoy ? "hoy" : `el ${larga}`} a las ${evento.revelaA}, hora de Bolivia`}
          inicial={estado}
        />
      )}
      <BotonDemo className="boton" mensaje="Aquí se abriría la web del organizador. Este evento es inventado.">
        {evento.precio === "Entrada libre" ? "Anotarme en la web del organizador" : "Comprar en la web del organizador"}
      </BotonDemo>
      <Apartado>Quiénes tocan</Apartado>
      <ListaEnlaces
        items={evento.djs.flatMap((id) => {
          const dj = buscarDj(id);
          return dj ? [{ href: `/dj/${id}`, nombre: dj.nombre, detalle: dj.estilo }] : [];
        })}
      />
    </Ficha>
  );
}
