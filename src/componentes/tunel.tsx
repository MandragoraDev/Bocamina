"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import { vigilar } from "@/lib/motor";
import { cavarTunel, PALETAS, type Paleta } from "@/lib/tunel";

type Props = { semilla: string; paleta: Paleta; capas?: number; estirar?: boolean };

export function Tunel({ semilla, paleta, capas = 9, estirar }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();
  const anillos = useMemo(() => cavarTunel(semilla, paleta, capas), [semilla, paleta, capas]);

  // Se vuelve a registrar cuando cambian las capas para no mover nodos viejos.
  useEffect(() => (ref.current ? vigilar(ref.current) : undefined), [anillos]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio={estirar ? "none" : "xMidYMid slice"}
      className="block size-full overflow-hidden"
    >
      <defs>
        {anillos.map(({ giro, colores }, i) => (
          <linearGradient key={i} id={`${id}-${i}`} gradientTransform={`rotate(${giro} .5 .5)`}>
            <stop stopColor={colores[0]} />
            <stop offset=".55" stopColor={colores[1]} />
            <stop offset="1" stopColor={colores[2]} />
          </linearGradient>
        ))}
      </defs>
      <rect x="-50" y="-50" width="200" height="200" fill={PALETAS[paleta][0]} />
      {anillos.map(({ t, x, y, puntos }, i) => (
        <polygon
          key={`${semilla}-${i}`}
          data-t={t}
          data-x={x}
          data-y={y}
          transform={`translate(${x} ${y})`}
          fill={`url(#${id}-${i})`}
          points={puntos}
        />
      ))}
    </svg>
  );
}
