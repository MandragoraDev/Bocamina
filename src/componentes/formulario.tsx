"use client";

import { useEffect, useRef, useState } from "react";
import { CIUDADES } from "@/datos/eventos";
import { PALETAS, type Paleta } from "@/lib/tunel";
import { Apartado, Ficha, Titular } from "./ficha";
import { Tunel } from "./tunel";

const NOMBRES = Object.keys(PALETAS) as Paleta[];

export function Formulario({ hoy }: { hoy: string }) {
  const [nombre, setNombre] = useState("");
  const [enviado, setEnviado] = useState(false);
  const aviso = useRef<HTMLDivElement>(null);
  const titulo = nombre.trim() || "Tu evento";

  useEffect(() => {
    if (enviado) aviso.current?.focus();
  }, [enviado]);

  return (
    <Ficha
      imagen={
        <div className="relative size-full overflow-hidden bg-tinta">
          <Tunel semilla={titulo} paleta={NOMBRES[titulo.length % NOMBRES.length]} />
          <strong className="titulo-flyer cartel-0 text-[clamp(38px,5vw,110px)] font-normal">{titulo}</strong>
        </div>
      }
    >
      <Titular>Publica tu fecha</Titular>
      {enviado ? (
        <div ref={aviso} tabIndex={-1} className="outline-none">
          <Apartado>Listo, quedó en revisión</Apartado>
          <p className="max-w-[52ch]">Así vería la confirmación quien organiza. En la agenda aparecería después de aprobarlo.</p>
          <button
            className="boton"
            onClick={() => {
              setNombre("");
              setEnviado(false);
            }}
          >
            Publicar otra fecha
          </button>
        </div>
      ) : (
        <>
          <p className="mb-6 max-w-[52ch]">No necesitas cuenta. Revisamos cada envío antes de que salga en la agenda.</p>
          <form
            className="grid max-w-[620px] gap-[18px] font-medium"
            onSubmit={(e) => {
              e.preventDefault();
              setEnviado(true);
            }}
          >
            <label className="grid gap-1.5">
              Nombre del evento
              <input
                className="campo"
                name="nombre"
                required
                pattern=".*\S.*"
                title="Escribe el nombre del evento"
                maxLength={28}
                autoComplete="off"
                placeholder="Escríbelo y mira el flyer"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </label>
            <label className="grid gap-1.5">
              Ciudad
              <select className="campo" name="ciudad">
                {CIUDADES.map((ciudad) => (
                  <option key={ciudad}>{ciudad}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5">
              Fecha
              <input className="campo" name="fecha" type="date" min={hoy} required />
            </label>
            <label className="grid gap-1.5">
              Quiénes tocan
              <input className="campo" name="djs" placeholder="Separa los nombres con comas" />
            </label>
            <label className="grid gap-1.5">
              Enlace para entradas
              <input className="campo" name="enlace" type="url" placeholder="https://" />
            </label>
            <label className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
              <input className="size-[26px] accent-acento" name="secreto" type="checkbox" />
              Mantener el lugar en secreto y revelarlo horas antes
            </label>
            <button className="boton">Enviar a revisión</button>
            <p className="text-[15px] font-normal text-tinta-suave">Es una simulación: nada se envía ni se guarda.</p>
          </form>
        </>
      )}
    </Ficha>
  );
}
