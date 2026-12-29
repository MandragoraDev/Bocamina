"use client";

import { golpear } from "./motor";
import { azar } from "./tunel";

let ctx: AudioContext | undefined;
let ruido: AudioBuffer | undefined;

/** Genera un techno sencillo y distinto para cada DJ. Devuelve la función que lo detiene. */
export function crearRitmo(semilla: string, bpm: number) {
  const ac = (ctx ??= new AudioContext());
  void ac.resume();
  const salida = ac.createGain();
  salida.gain.value = 0.5;
  salida.connect(ac.destination);

  if (!ruido) {
    ruido = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate);
    const datos = ruido.getChannelData(0);
    for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;
  }

  const r = azar(semilla);
  const patron = Array.from({ length: 16 }, (_, i) => (i % 4 && r() > 0.42 ? [0, 0, 3, 7, 12][Math.floor(r() * 5)] : null));
  const raiz = 41 + r() * 14;
  const paso = 60 / bpm / 4;
  let n = 0;
  let t = ac.currentTime + 0.08;
  let activo = true;

  const volumen = (valor: number, cuando: number, dura: number) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(valor, cuando);
    g.gain.exponentialRampToValueAtTime(0.001, cuando + dura);
    g.connect(salida);
    return g;
  };

  const bombo = () => {
    const o = ac.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.09);
    o.connect(volumen(1, t, 0.32));
    o.start(t);
    o.stop(t + 0.34);
    setTimeout(() => activo && golpear(), (t - ac.currentTime) * 1000);
  };

  const platillo = (fuerza: number) => {
    const fuente = ac.createBufferSource();
    const filtro = ac.createBiquadFilter();
    fuente.buffer = ruido!;
    filtro.type = "highpass";
    filtro.frequency.value = 7500;
    fuente.connect(filtro).connect(volumen(fuerza, t, 0.07));
    fuente.start(t);
  };

  const bajo = (nota: number) => {
    const o = ac.createOscillator();
    const filtro = ac.createBiquadFilter();
    o.type = "sawtooth";
    o.frequency.value = raiz * 2 ** (nota / 12);
    filtro.type = "lowpass";
    filtro.Q.value = 9;
    filtro.frequency.value = 320 + 260 * Math.sin(n / 21) + (n % 5) * 40;
    o.connect(filtro).connect(volumen(0.3, t, 0.16));
    o.start(t);
    o.stop(t + 0.18);
  };

  const programar = () => {
    // Si la pestaña estuvo dormida, retoma desde ahora en vez de recuperar golpes.
    if (t < ac.currentTime) t = ac.currentTime + 0.05;
    while (t < ac.currentTime + 0.15) {
      const s = n % 16;
      if (s % 4 === 0) bombo();
      if (s % 4 === 2) platillo(0.22);
      else if (n > 63 && s % 2) platillo(0.08);
      const nota = patron[s];
      if (n > 15 && nota !== null) bajo(nota);
      n++;
      t += paso;
    }
  };

  programar();
  const reloj = setInterval(programar, 40);
  return () => {
    activo = false;
    clearInterval(reloj);
    salida.gain.setTargetAtTime(0, ac.currentTime, 0.03);
    setTimeout(() => salida.disconnect(), 400);
  };
}
