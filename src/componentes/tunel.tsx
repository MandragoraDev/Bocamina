"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import { animarTunel } from "@/lib/motor";
import { cavarTunel, desvio, PALETAS, radio, type Paleta } from "@/lib/tunel";

type Props = { semilla: string; paleta: Paleta; capas?: number; estirar?: boolean; velocidad?: number };

export function Tunel({ semilla, paleta, capas = 11, estirar, velocidad = 0.22 }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();
  const { cx, cy, anillos } = useMemo(() => cavarTunel(semilla, paleta, capas), [semilla, paleta, capas]);

  // Depende de los anillos: si cambian, hay que soltar los nodos viejos.
  useEffect(() => (ref.current ? animarTunel(ref.current, cx, cy, velocidad) : undefined), [anillos, cx, cy, velocidad]);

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
      {anillos.map(({ puntos }, i) => {
        const cerca = capas - 0.5 - i;
        const lejos = desvio(cerca, capas);
        return (
          <polygon
            key={`${semilla}-${paleta}-${i}`}
            transform={`translate(${(50 + cx * lejos).toFixed(2)} ${(50 + cy * lejos).toFixed(2)}) scale(${radio(cerca, capas).toFixed(3)})`}
            fill={`url(#${id}-${i})`}
            points={puntos}
          />
        );
      })}
    </svg>
  );
}
