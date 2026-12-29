"use client";

import { useEffect, useRef } from "react";
import { animarLuces } from "@/lib/motor";
import { azar, cavarTunel } from "@/lib/tunel";

/** Aletas de hormigón alrededor de la boca, como un monumento visto desde abajo. */
function aletas() {
  const r = azar("monumento");
  return Array.from({ length: 13 }, (_, i) => {
    const a = (i / 13) * 6.283 + (r() - 0.5) * 0.22;
    const abre = 0.15 + r() * 0.09;
    const dentro = 33 + r() * 13;
    const p = (angulo: number, q: number) => `${(50 + Math.cos(angulo) * q).toFixed(1)},${(46 + Math.sin(angulo) * q).toFixed(1)}`;
    return {
      luz: `${p(a, dentro)} ${p(a + abre, dentro + 5)} ${p(a + abre * 1.5, 110)} ${p(a, 110)}`,
      sombra: `${p(a, dentro)} ${p(a - abre * 0.7, dentro + 9)} ${p(a - abre * 0.9, 110)} ${p(a, 110)}`,
    };
  });
}
const ALETAS = aletas();

export function Hormigon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
      <defs>
        <radialGradient id="aleta-luz" gradientUnits="userSpaceOnUse" cx="50" cy="46" r="75">
          <stop offset=".5" stopColor="#d9d7cf" />
          <stop offset="1" stopColor="#7c7a71" />
        </radialGradient>
        <radialGradient id="aleta-sombra" gradientUnits="userSpaceOnUse" cx="50" cy="46" r="75">
          <stop offset=".5" stopColor="#57554c" />
          <stop offset="1" stopColor="#1f1e18" />
        </radialGradient>
      </defs>
      {ALETAS.map(({ luz, sombra }) => (
        <g key={luz}>
          <polygon points={sombra} fill="url(#aleta-sombra)" />
          <polygon points={luz} fill="url(#aleta-luz)" />
        </g>
      ))}
    </svg>
  );
}

/** `semilla` es la del túnel: las luces salen de su mismo fondo. */
export function Luces({ semilla }: { semilla: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const { cx, cy } = cavarTunel(semilla, "azurita", 1);
    return animarLuces(ref.current, 50 + cx, 50 + cy);
  }, [semilla]);
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full opacity-0">
      <defs>
        <linearGradient id="haz">
          <stop stopColor="#ff7aa8" stopOpacity=".95" />
          <stop offset="1" stopColor="#f1efe6" stopOpacity=".12" />
        </linearGradient>
      </defs>
      {[1.6, 0.8, 2.6, 1, 1.9, 0.7, 2.2, 1.2, 0.8].map((ancho, i) => (
        <polygon key={i} points={`0,-.12 0,.12 120,${ancho * 2} 120,${-ancho * 2}`} fill="url(#haz)" />
      ))}
    </svg>
  );
}
