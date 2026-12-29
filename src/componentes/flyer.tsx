import { ViewTransition } from "react";
import type { Paleta } from "@/lib/tunel";
import { Tunel } from "./tunel";

type Props = {
  /** El mismo id en la lista y en la ficha hace que el flyer viaje entre páginas. */
  id: string;
  paleta: Paleta;
  titulo?: string;
  /** Fecha en grande, para los carteles de la agenda. */
  dia?: string;
  /** Composición del cartel: 0 abajo, 1 arriba, 2 vertical. */
  forma?: number;
  velocidad?: number;
  capas?: number;
  className?: string;
  style?: React.CSSProperties;
};

/** La palabra más larga cabe en el ancho; en vertical, el nombre entero cabe en el alto. */
function tamano(titulo: string, forma: number) {
  const palabra = Math.max(...titulo.split(" ").map((p) => p.length));
  const tope = forma === 2 ? `${(88 / (titulo.length * 0.66)).toFixed(1)}cqh` : `${(90 / (palabra * 0.76)).toFixed(1)}cqw`;
  return `min(84px, 17cqw, ${tope})`;
}

export function Flyer({ id, paleta, titulo, dia, forma = 0, velocidad, capas, className = "", style }: Props) {
  return (
    <ViewTransition name={`flyer-${id}`} share="flyer" default="none">
      <div className={`relative overflow-hidden bg-noche [container-type:size] ${className}`} style={style}>
        <Tunel semilla={id} paleta={paleta} capas={capas} velocidad={velocidad} />
        {dia && <span className={`cartel-dia cartel-dia-${forma}`}>{dia}</span>}
        {titulo && (
          <strong
            data-texto={titulo}
            style={{ fontSize: tamano(titulo, forma) }}
            className={`titulo-flyer cartel-${forma} font-normal`}
          >
            {titulo}
          </strong>
        )}
      </div>
    </ViewTransition>
  );
}
