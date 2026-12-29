import Link from "next/link";

/** Imagen a un lado y datos al otro; en celular, uno debajo del otro. */
export function Ficha({ volver, imagen, children }: { volver?: { href: string; texto: string }; imagen: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="margen pt-7 pb-14">
      {volver && (
        <Link href={volver.href} className="inline-block py-3 font-medium underline">
          {volver.texto}
        </Link>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-[clamp(32px,5vw,110px)] ultra:grid-cols-2">
        <div className="aspect-4/5 lg:sticky lg:top-[84px] lg:aspect-auto lg:h-[min(calc(100svh-110px),1100px)]">{imagen}</div>
        <div className="lg:max-w-[820px] ultra:max-w-[1000px] ultra:text-[22px]">{children}</div>
      </div>
    </div>
  );
}

export const Titular = ({ children }: { children: React.ReactNode }) => (
  <h1 className="mb-3.5 text-[clamp(38px,5vw,84px)] tracking-[-0.03em] ultra:text-[120px]">{children}</h1>
);

export const Apartado = ({ children }: { children: React.ReactNode }) => <h2 className="mt-8 mb-2.5 text-2xl">{children}</h2>;

export function ListaEnlaces({ items }: { items: { href: string; nombre: string; detalle: string }[] }) {
  return (
    <ul>
      {items.map(({ href, nombre, detalle }) => (
        <li key={href}>
          <Link href={href} className="group flex items-baseline justify-between gap-3.5 border-b-2 border-hormigon-oscuro py-3.5">
            <b className="font-titulo text-2xl leading-[1.1] font-normal group-hover:text-acento">{nombre}</b>
            <span className="text-right text-tinta-suave">{detalle}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
