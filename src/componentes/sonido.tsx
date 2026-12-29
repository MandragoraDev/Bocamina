"use client";

import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { encenderFiesta, marcarTempo } from "@/lib/motor";
import { crearRitmo } from "@/lib/ritmo";

type Pista = { id: string; dj: string; set: string; bpm: number };
type Sonido = { actual: Pista | null; rave: boolean; alternar: (pista: Pista) => void; alternarRave: () => void };

const Contexto = createContext<Sonido>({ actual: null, rave: false, alternar: () => {}, alternarRave: () => {} });
const CASA: Pista = { id: "bocamina", dj: "Bocamina", set: "Bajo tierra", bpm: 134 };

export function ProveedorSonido({ children }: { children: React.ReactNode }) {
  const [actual, setActual] = useState<Pista | null>(null);
  const [rave, setRave] = useState(false);
  const parar = useRef<(() => void) | null>(null);

  const detener = useCallback(() => {
    parar.current?.();
    parar.current = null;
    setActual(null);
  }, []);

  const tocar = useCallback(
    (pista: Pista) => {
      detener();
      marcarTempo(pista.bpm);
      parar.current = crearRitmo(pista.id, pista.bpm);
      setActual(pista);
    },
    [detener],
  );

  const alternar = useCallback((pista: Pista) => (actual?.id === pista.id ? detener() : tocar(pista)), [actual, detener, tocar]);

  // Al entrar se respeta el set que ya esté sonando; al salir, vuelve la luz y el silencio.
  const alternarRave = useCallback(() => {
    if (rave) detener();
    else if (!actual) tocar(CASA);
    setRave(!rave);
  }, [rave, actual, detener, tocar]);

  useEffect(() => () => parar.current?.(), []);

  useEffect(() => {
    document.documentElement.classList.toggle("rave", rave);
    encenderFiesta(rave);
  }, [rave]);

  const valor = useMemo(() => ({ actual, rave, alternar, alternarRave }), [actual, rave, alternar, alternarRave]);

  return (
    <Contexto value={valor}>
      {children}
      {(actual || rave) && (
        <div className="margen fixed inset-x-0 bottom-[58px] z-10 flex items-center justify-between gap-3 bg-rosa py-1.5 text-noche lg:inset-x-auto lg:right-(--margen) lg:bottom-5 lg:gap-7 lg:px-5">
          <span role="status">{actual ? `${actual.dj}: ${actual.set}` : "En silencio"}</span>
          <span className="flex shrink-0 gap-5">
            {actual && (
              <button onClick={detener} className="min-h-11 font-bold underline">
                Detener
              </button>
            )}
            {rave && (
              <button onClick={alternarRave} className="min-h-11 font-bold underline">
                Prender la luz
              </button>
            )}
          </span>
        </div>
      )}
    </Contexto>
  );
}

export function BotonRave() {
  const { rave, alternarRave } = use(Contexto);
  return (
    <button
      onClick={alternarRave}
      aria-pressed={rave}
      className="corte-aviso bg-rosa px-6 pt-3.5 pb-4 font-titulo text-xl leading-tight text-noche transition-transform hover:-rotate-2 hover:scale-105 lg:text-2xl"
    >
      {rave ? "Prender la luz" : "Entrar al rave"}
    </button>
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
