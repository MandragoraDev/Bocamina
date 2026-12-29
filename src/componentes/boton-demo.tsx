"use client";

import { useEffect, useState } from "react";

/** Botón que en un proyecto real abriría otra web; aquí solo explica qué pasaría. */
export function BotonDemo({ mensaje, className, children }: { mensaje: string; className: string; children: React.ReactNode }) {
  const [veces, setVeces] = useState(0);

  useEffect(() => {
    if (!veces) return;
    const reloj = setTimeout(() => setVeces(0), 3500);
    return () => clearTimeout(reloj);
  }, [veces]);

  return (
    <>
      <button className={className} onClick={() => setVeces((v) => v + 1)}>
        {children}
      </button>
      <span role="status">
        {veces > 0 && (
          <span className="fixed bottom-[130px] left-1/2 z-20 w-max max-w-[calc(100vw-32px)] -translate-x-1/2 bg-tinta px-[18px] py-3.5 text-base font-normal text-papel lg:bottom-8">
            {mensaje}
          </span>
        )}
      </span>
    </>
  );
}
