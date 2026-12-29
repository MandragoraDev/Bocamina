import Link from "next/link";
import { Cinta } from "@/componentes/cinta";
import { Flyer } from "@/componentes/flyer";
import { Hormigon, Luces } from "@/componentes/hormigon";
import { Multitud } from "@/componentes/multitud";
import { BotonRave } from "@/componentes/sonido";
import { Tunel } from "@/componentes/tunel";
import { buscarDj } from "@/datos/djs";
import { CIUDADES, proximosEventos } from "@/datos/eventos";
import { diaNumero, diaSemana, fechaCorta, fechaLarga, hoyBolivia } from "@/lib/fechas";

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
          <Tunel semilla="bocamina7" paleta="azurita" capas={17} velocidad={0.9} estirar />
          <Hormigon />
          <div className="penumbra" />
          <Luces semilla="bocamina7" />
        </div>
        <Multitud />
        <h1>Bocamina</h1>
        <div className="absolute top-[18px] left-(--margen) z-2 grid justify-items-start gap-3 lg:top-[34px]">
          <Link
            href={`/evento/${proximo.id}`}
            className="corte-aviso bg-cal text-noche px-[18px] pt-3 pb-3.5 leading-[1.3] font-medium lg:px-[26px] lg:pt-[18px] lg:pb-5"
          >
            Próxima fecha: {proximo.fecha === hoy ? "esta noche" : fechaLarga(proximo.fecha)}
            <b className="block font-titulo text-[22px] leading-[1.15] font-normal lg:text-3xl">
              {proximo.nombre}, {proximo.ciudad}
            </b>
          </Link>
          <BotonRave />
        </div>
      </header>

      <div className="cintas">
        <Cinta className="bg-rosa text-noche" sentido={-1} textos={["ТЕХНО", "БОЛИВИЯ", "ПОД ЗЕМЛЁЙ", "РЕЙВ"]} />
        <Cinta className="bg-azul text-blanco" textos={eventos.map((e) => `${fechaCorta(e.fecha)} ${e.nombre} ${e.ciudad}`)} />
      </div>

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
          {lista.map((e, i) => (
            <li key={e.id}>
              <Link href={`/evento/${e.id}`} className="block">
                <Flyer
                  id={e.id}
                  paleta={e.paleta}
                  titulo={e.nombre}
                  dia={diaNumero(e.fecha)}
                  forma={i % 3}
                  className="aspect-5/4 sm:aspect-4/5"
                />
                <div className="pt-3">
                  <div>
                    <p className="font-bold first-letter:uppercase">
                      {e.fecha === hoy ? "esta noche" : diaSemana(e.fecha)}, {fechaCorta(e.fecha)}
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
