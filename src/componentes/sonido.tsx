"use client";

import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { crearRitmo } from "@/lib/ritmo";

type Pista = { id: string; dj: string; set: string; bpm: number };
type Sonido = { actual: Pista | null; alternar: (pista: Pista) => void };

const Contexto = createContext<Sonido>({ actual: null, alternar: () => {} });

export function ProveedorSonido({ children }: { children: React.ReactNode }) {
  const [actual, setActual] = useState<Pista | null>(null);
  const parar = useRef<(() => void) | null>(null);

  const detener = useCallback(() => {
    parar.current?.();
    parar.current = null;
    setActual(null);
  }, []);

  const alternar = useCallback(
    (pista: Pista) => {
      const repetida = actual?.id === pista.id;
      detener();
      if (repetida) return;
      parar.current = crearRitmo(pista.id, pista.bpm);
      setActual(pista);
    },
    [actual, detener],
  );

  useEffect(() => () => parar.current?.(), []);

  const valor = useMemo(() => ({ actual, alternar }), [actual, alternar]);

  return (
    <Contexto value={valor}>
      {children}
      {actual && (
        <div className="margen fixed inset-x-0 bottom-[58px] z-10 flex items-center justify-between gap-3 bg-rosa py-1.5 lg:inset-x-auto lg:right-(--margen) lg:bottom-5 lg:gap-7 lg:px-5">
          <span role="status">
            {actual.dj}: {actual.set}
          </span>
          <button onClick={detener} className="min-h-11 font-bold underline">
            Detener
          </button>
        </div>
      )}
    </Contexto>
  );
}

export function BotonSet(pista: Pista) {
  const { actual, alternar } = use(Contexto);
  const sonando = actual?.id === pista.id;
  return (
    <div className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 py-2.5">
      <button
        onClick={() => alternar(pista)}
        aria-label={`${sonando ? "Detener" : "Reproducir"} ${pista.set}`}
        className="corte-play grid size-16 place-items-center bg-tinta"
      >
        <svg viewBox="0 0 24 24" className="w-6 fill-papel" aria-hidden="true">
          <path d={sonando ? "M4 3h6v18H4zM14 3h6v18h-6z" : "M5 2l16 10L5 22z"} />
        </svg>
      </button>
      <div>
        <b>{pista.set}</b>
        <p>{pista.bpm} BPM</p>
      </div>
    </div>
  );
}
