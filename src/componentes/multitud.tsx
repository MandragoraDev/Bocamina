"use client";

import { useEffect, useMemo, useRef } from "react";
import { animarMultitud } from "@/lib/motor";
import { azar } from "@/lib/tunel";

const ANCHO = 2600;
const GRUPOS = 7;

/** Figuras angulosas, todas distintas: cabeza, hombros y a veces brazos arriba. */
function reunir(semilla: string, paso: number, base: number, escala: number) {
  const r = azar(semilla);
  const grupos = Array.from({ length: GRUPOS }, () => ({ cuerpos: "", brazos: "" }));
  for (let x = -20, i = 0; x < ANCHO + 20; x += paso * (0.75 + r() * 0.5), i++) {
    const grupo = grupos[Math.floor(r() * GRUPOS)];
    const e = escala * (0.88 + r() * 0.26);
    const alto = base + r() * 16;
    const p = (dx: number, dy: number) => `${(x + dx * e).toFixed(1)} ${(alto + dy * e).toFixed(1)}`;
    const j = () => (r() - 0.5) * 3;
    grupo.cuerpos += `M${p(-6 + j(), -20)}L${p(1 + j(), -24)}L${p(7 + j(), -17 + j())}L${p(5, -7)}L${p(4, -3)}L${p(15 + j(), 2)}L${p(19, 14)}L${p(18, 120)}L${p(-18, 120)}L${p(-19, 14)}L${p(-15 + j(), 2)}L${p(-4, -3)}L${p(-7 + j(), -8)}Z`;
    const brazo = (lado: number) => {
      const codoX = lado * (17 + r() * 9);
      const manoX = codoX + (r() - 0.6) * lado * 16;
      return `M${p(lado * 14, 9)}L${p(codoX, -14 - r() * 8)}L${p(manoX, -40 - r() * 16)}`;
    };
    const gesto = r();
    if (gesto > 0.42) grupo.brazos += brazo(r() > 0.5 ? 1 : -1);
    if (gesto > 0.8) grupo.brazos += brazo(1) + brazo(-1);
  }
  return grupos;
}

export function Multitud() {
  const ref = useRef<SVGSVGElement>(null);
  const filas = useMemo(
    () => [
      { grupos: reunir("fondo", 38, 74, 0.8), color: "#0b1030", grosor: 6 },
      { grupos: reunir("frente", 50, 96, 1.12), color: "#15140f", grosor: 9 },
    ],
    [],
  );
  useEffect(() => (ref.current ? animarMultitud(ref.current) : undefined), []);

  return (
    <svg ref={ref} aria-hidden="true" viewBox={`0 0 ${ANCHO} 160`} className="multitud">
      {filas.map(({ grupos, color, grosor }) =>
        grupos.map(({ cuerpos, brazos }, i) => (
          <g key={color + i} data-salto={(i / (GRUPOS - 1)).toFixed(2)}>
            <path d={cuerpos} fill={color} />
            <path d={brazos} fill="none" stroke={color} strokeWidth={grosor} strokeLinejoin="bevel" />
          </g>
        )),
      )}
      {/* Suelo: tapa los huecos entre cuerpos. */}
      <path d={`M0 230V136L${ANCHO * 0.2} 142 ${ANCHO * 0.45} 134 ${ANCHO * 0.7} 143 ${ANCHO} 135V230Z`} fill="#15140f" />
    </svg>
  );
}
