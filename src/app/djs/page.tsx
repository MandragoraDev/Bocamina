import type { Metadata } from "next";
import Link from "next/link";
import { Flyer } from "@/componentes/flyer";
import { DJS } from "@/datos/djs";
import { recorte } from "@/lib/tunel";

export const metadata: Metadata = { title: "DJs", description: "DJs emergentes de la escena techno de Bolivia. Perfiles de ejemplo." };

export default function Djs() {
  return (
    <section className="margen pt-7 pb-14">
      <h1 className="text-[clamp(30px,4vw,52px)]">DJs que recién salen a la superficie</h1>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 ancha:grid-cols-6">
        {DJS.map((dj) => (
          <li key={dj.id}>
            <Link href={`/dj/${dj.id}`} className="block">
              <Flyer id={`dj-${dj.id}`} paleta={dj.paleta} className="aspect-square" style={{ clipPath: recorte(dj.id) }} />
              <h2 className="mt-2.5 text-[clamp(20px,5.6vw,32px)] ancha:text-[28px]">{dj.nombre}</h2>
              <p>
                {dj.estilo}, {dj.ciudad}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
