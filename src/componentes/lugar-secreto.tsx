"use client";

import { useCallback, useEffect, useState } from "react";
import type { EstadoLugar } from "@/datos/lugares-secretos";
import { cuentaAtras } from "@/lib/fechas";

type Props = { eventoId: string; cuando: string; inicial: EstadoLugar };

export function LugarSecreto({ eventoId, cuando, inicial }: Props) {
  const [lugar, setLugar] = useState(inicial.estado === "revelado" ? inicial.lugar : null);
  const [limite, setLimite] = useState<number | null>(null);
  const [falta, setFalta] = useState(inicial.estado === "oculto" ? inicial.faltaMs : 0);
  const [fallo, setFallo] = useState(false);

  // El servidor decide: el reloj del teléfono solo sirve para la cuenta atrás.
  const consultar = useCallback(async () => {
    try {
      const respuesta = await fetch(`/api/eventos/${eventoId}/lugar`, { cache: "no-store" });
      if (!respuesta.ok) throw new Error(String(respuesta.status));
      const datos: EstadoLugar = await respuesta.json();
      setFallo(false);
      if (datos.estado === "revelado") return setLugar(datos.lugar);
      setFalta(datos.faltaMs);
      setLimite(Date.now() + datos.faltaMs);
    } catch {
      setFallo(true);
    }
  }, [eventoId]);

  useEffect(() => {
    if (lugar) return;
    const inicio = setTimeout(consultar, 0);
    return () => clearTimeout(inicio);
  }, [lugar, consultar]);

  useEffect(() => {
    if (lugar || limite === null) return;
    const reloj = setInterval(() => {
      const resta = limite - Date.now();
      setFalta(Math.max(0, resta));
      if (resta > 0) return;
      clearInterval(reloj);
      void consultar();
    }, 1000);
    return () => clearInterval(reloj);
  }, [lugar, limite, consultar]);

  return (
    <div className="corte-secreto oscuro mt-6 bg-tinta px-5 pt-[22px] pb-[26px] text-papel" aria-live="polite">
      {lugar ? (
        <>
          <h2 className="mb-2 text-2xl">Ya se puede llegar</h2>
          <p className="font-bold">{lugar}</p>
        </>
      ) : (
        <>
          <h2 className="mb-2 text-2xl">El lugar es secreto</h2>
          <p>La dirección aparecerá aquí {cuando}.</p>
          <p aria-live="off">
            Faltan <b className="tabular-nums">{cuentaAtras(falta)}</b>
          </p>
          {fallo && (
            <button onClick={consultar} className="mt-3 min-h-[46px] border-2 border-papel px-4">
              No hubo conexión. Volver a consultar
            </button>
          )}
        </>
      )}
    </div>
  );
}
