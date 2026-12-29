import { ViewTransition } from "react";
import type { Paleta } from "@/lib/tunel";
import { Tunel } from "./tunel";

type Props = {
  /** El mismo id en la lista y en la ficha hace que el flyer viaje entre páginas. */
  id: string;
  paleta: Paleta;
  titulo?: string;
  capas?: number;
  className?: string;
  style?: React.CSSProperties;
};

export function Flyer({ id, paleta, titulo, capas, className = "", style }: Props) {
  return (
    <ViewTransition name={`flyer-${id}`} share="flyer" default="none">
      <div className={`relative overflow-hidden bg-tinta ${className}`} style={style}>
        <Tunel semilla={id} paleta={paleta} capas={capas} />
        {titulo && (
          <strong className="titulo-flyer text-[clamp(34px,10.5vw,60px)] font-normal sm:text-[clamp(34px,5vw,60px)] ancha:text-[min(3vw,84px)] ultra:text-[min(2.1vw,72px)]">
            {titulo}
          </strong>
        )}
      </div>
    </ViewTransition>
  );
}
