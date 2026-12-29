import Link from "next/link";
import { Flyer } from "@/componentes/flyer";
import { Tunel } from "@/componentes/tunel";
import { buscarDj } from "@/datos/djs";
import { CIUDADES, proximosEventos } from "@/datos/eventos";
import { diaNumero, diaSemana, fechaLarga, hoyBolivia, mes } from "@/lib/fechas";

export default async function Agenda({ searchParams }: { searchParams: Promise<{ ciudad?: string | string[] }> }) {
  const { ciudad } = await searchParams;
  const elegida = CIUDADES.find((c) => c === ciudad);
  // eslint-disable-next-line react-hooks/purity -- la página se genera en cada visita
  const ahora = Date.now();
  const hoy = hoyBolivia(ahora);
  const eventos = proximosEventos(ahora);
  const proximo = eventos[0];
  const lista = eventos.filter((e) => !elegida || e.ciudad === elegida);

  return (
    <>
      <header className="portada">
        <div className="portada-tunel">
          <Tunel semilla="bocamina7" paleta="azurita" capas={15} estirar />
        </div>
        <h1>Bocamina</h1>
        <Link
          href={`/evento/${proximo.id}`}
          className="corte-aviso absolute top-[18px] left-(--margen) bg-hormigon px-[18px] pt-3 pb-3.5 leading-[1.3] font-medium lg:top-[34px] lg:px-[26px] lg:pt-[18px] lg:pb-5"
        >
          Próxima fecha: {proximo.fecha === hoy ? "esta noche" : fechaLarga(proximo.fecha)}
          <b className="block font-titulo text-[22px] leading-[1.15] font-normal lg:text-3xl">
            {proximo.nombre}, {proximo.ciudad}
          </b>
        </Link>
      </header>

      <section className="margen pt-7 pb-14">
        <h2 className="text-[clamp(30px,4vw,52px)]">Agenda techno de Bolivia</h2>
        <nav aria-label="Filtrar por ciudad" className="mt-[18px] mb-[34px] flex flex-wrap gap-2">
          {[undefined, ...CIUDADES].map((c) => (
            <Link
              key={c ?? "todas"}
              href={c ? { query: { ciudad: c } } : "/"}
              scroll={false}
              aria-current={c === elegida ? "true" : undefined}
              className="min-h-[46px] border-2 border-tinta px-4 py-2 font-medium aria-[current=true]:bg-tinta aria-[current=true]:text-papel"
            >
              {c ?? "Todas"}
            </Link>
          ))}
        </nav>
        <ul className="agenda grid grid-cols-[minmax(0,1fr)] gap-10 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:max-ancha:[&>li:nth-child(3n+2)]:mt-16 ancha:grid-cols-4 ancha:[&>li:nth-child(even)]:mt-[72px] ultra:grid-cols-6">
          {lista.map((e) => (
            <li key={e.id}>
              <Link href={`/evento/${e.id}`} className="block">
                <Flyer id={e.id} paleta={e.paleta} titulo={e.nombre} className="aspect-5/4 sm:aspect-4/5" />
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5 pt-3">
                  <span className="font-titulo text-[58px] leading-[0.9] tracking-[-0.05em]">{diaNumero(e.fecha)}</span>
                  <div>
                    <p className="font-bold">
                      de {mes(e.fecha)}, {e.fecha === hoy ? "esta noche" : diaSemana(e.fecha)}
                    </p>
                    <p>{e.ciudad}</p>
                    <p>{e.djs.map((id) => buscarDj(id)?.nombre).join(", ")}</p>
                    <p>
                      {e.precio}
                      {e.revelaA && ". Lugar secreto"}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
