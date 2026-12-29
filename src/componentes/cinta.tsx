"use client";

import { useEffect, useRef } from "react";
import { animarCinta } from "@/lib/motor";

/** Es decorativa: todo lo que dice ya está en la agenda. */
export function Cinta({ textos, sentido = 1, className }: { textos: string[]; sentido?: 1 | -1; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? animarCinta(ref.current, sentido) : undefined), [sentido]);
  return (
    <div ref={ref} aria-hidden="true" className={`cinta ${className}`}>
      <div className="flex w-max will-change-transform">
        {Array.from({ length: 6 }, (_, copia) => (
          <span key={copia} className="flex shrink-0">
            {textos.map((texto) => (
              <span key={texto} className="flex items-center whitespace-nowrap">
                {texto}
                <i className="piedra" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
