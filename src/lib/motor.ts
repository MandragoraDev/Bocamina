"use client";

import { desvio, radio } from "./tunel";

// Un solo bucle mueve todo lo visible: túneles, multitud, luces y cintas.
type Escena = { mover: (ms: number, dt: number) => void };

const escenas = new Map<Element, Escena>();
const visibles = new Set<Escena>();
let metaX = 0;
let metaY = 0;
let x = 0;
let y = 0;
let golpe = 0;
let empuje = 0;
let ultimoScroll = 0;
let periodo = 480;
let compas = 0;
let fiesta = 0;
let metaFiesta = 0;
let cuadro = 0;
let antes = 0;
let vigia: IntersectionObserver | undefined;

/** Lo llama el sonido en cada bombo, para que todo salte junto. */
export function golpear() {
  golpe = 1;
  compas = performance.now();
}
export function marcarTempo(bpm: number) {
  periodo = 60_000 / bpm;
}
export function encenderFiesta(si: boolean) {
  metaFiesta = si ? 1 : 0;
}

function animar(ms: number) {
  const dt = Math.min(0.05, (ms - antes) / 1000);
  antes = ms;
  const suave = (k: number) => 1 - Math.pow(1 - k, dt * 60);
  x += (metaX - x) * suave(0.08);
  y += (metaY - y) * suave(0.08);
  golpe *= 1 - suave(0.1);
  fiesta += (metaFiesta - fiesta) * suave(0.05);
  empuje = Math.min(3, empuje * (1 - suave(0.06)) + Math.abs(scrollY - ultimoScroll) / 400);
  ultimoScroll = scrollY;
  for (const escena of visibles) escena.mover(ms, dt);
  cuadro = visibles.size ? requestAnimationFrame(animar) : 0;
}

function preparar() {
  addEventListener(
    "pointermove",
    (e) => {
      metaX = (e.clientX / innerWidth) * 2 - 1;
      metaY = (e.clientY / innerHeight) * 2 - 1;
    },
    { passive: true },
  );
  if (matchMedia("(pointer: coarse)").matches)
    addEventListener("scroll", () => (metaY = Math.sin(scrollY / 260)), { passive: true });
  return new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      const escena = escenas.get(target);
      if (!escena) continue;
      if (isIntersecting) visibles.add(escena);
      else visibles.delete(escena);
    }
    if (visibles.size && !cuadro) {
      antes = performance.now();
      ultimoScroll = scrollY;
      cuadro = requestAnimationFrame(animar);
    }
  });
}

function vigilar(nodo: Element, escena: Escena) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  vigia ??= preparar();
  escenas.set(nodo, escena);
  vigia.observe(nodo);
  return () => {
    vigia?.unobserve(nodo);
    visibles.delete(escena);
    escenas.delete(nodo);
  };
}

/** Caída sin fin: el anillo que sale por delante vuelve a nacer en el fondo. */
export function animarTunel(svg: SVGSVGElement, cx: number, cy: number, velocidad: number) {
  const anillos = [...svg.querySelectorAll("polygon")];
  const n = anillos.length;
  const enlace = svg.closest("a");
  let fase = 0.5;
  let ritmo = velocidad;
  return vigilar(svg, {
    mover(ms, dt) {
      const meta = velocidad * (enlace?.matches(":hover") ? 5 : 1) * (1 + fiesta * 1.2 + empuje) + golpe * 2.4;
      ritmo += (meta - ritmo) * 0.14;
      fase += ritmo * dt;
      while (fase >= 1) {
        fase -= 1;
        const primero = anillos.shift()!;
        anillos.push(primero);
        svg.append(primero);
      }
      const dx = x + Math.sin(ms / 2600) * 0.3;
      const dy = y + Math.cos(ms / 3300) * 0.25;
      for (let i = 0; i < n; i++) {
        const cerca = n - 1 - i + fase;
        const lejos = desvio(cerca, n);
        const px = 50 + (cx + dx * 17 * lejos) * lejos;
        const py = 50 + (cy + dy * 15 * lejos) * lejos;
        const giro = (dx * 9 + Math.sin(ms / 4100) * 12) * lejos;
        const r = radio(cerca, n) * (1 + golpe * 0.16 * lejos);
        anillos[i].setAttribute("transform", `translate(${px.toFixed(2)} ${py.toFixed(2)}) rotate(${giro.toFixed(2)}) scale(${r.toFixed(3)})`);
      }
    },
  });
}

/** Cada grupo salta con el bombo, con un pequeño desfase para que se vea humano. */
export function animarMultitud(svg: SVGSVGElement) {
  const grupos = [...svg.querySelectorAll<SVGGElement>("[data-salto]")].map((nodo) => ({ nodo, desfase: Number(nodo.dataset.salto) }));
  return vigilar(svg, {
    mover(ms) {
      const pulso = (ms - compas) / periodo;
      const alto = 5 + fiesta * 13;
      for (const { nodo, desfase } of grupos) {
        const salto = Math.abs(Math.cos(Math.PI * (pulso + desfase * 0.28))) * alto * (0.6 + desfase * 0.4);
        const vaiven = Math.sin(ms / 900 + desfase * 6) * 3 + x * 6 * desfase;
        nodo.setAttribute("transform", `translate(${vaiven.toFixed(2)} ${(-salto).toFixed(2)})`);
      }
    },
  });
}

/** Haces de luz que barren desde el fondo del túnel. Solo aparecen en modo rave. */
export function animarLuces(svg: SVGSVGElement, cx: number, cy: number) {
  const haces = [...svg.querySelectorAll("polygon")];
  return vigilar(svg, {
    mover(ms) {
      svg.style.opacity = (fiesta * (0.55 + golpe * 0.45)).toFixed(3);
      const px = cx + (x + Math.sin(ms / 2600) * 0.3) * 17;
      const py = cy + (y + Math.cos(ms / 3300) * 0.25) * 15;
      haces.forEach((haz, i) => {
        const giro = (i / haces.length) * 360 + Math.sin(ms / (1500 + i * 230) + i) * 34 + x * 20;
        haz.setAttribute("transform", `translate(${px.toFixed(2)} ${py.toFixed(2)}) rotate(${giro.toFixed(2)})`);
      });
    },
  });
}

/** Cinta de texto continua: el scroll la acelera. */
export function animarCinta(caja: HTMLElement, sentido: 1 | -1) {
  const tira = caja.firstElementChild as HTMLElement;
  let ancho = 0;
  let pos = 0;
  const medidor = new ResizeObserver(() => (ancho = (tira.firstElementChild as HTMLElement).offsetWidth));
  medidor.observe(tira);
  const soltar = vigilar(caja, {
    mover(_, dt) {
      if (!ancho) return;
      pos = (pos + (55 + fiesta * 70 + empuje * 260 + golpe * 120) * dt) % ancho;
      tira.style.transform = `translate3d(${(sentido === 1 ? -pos : pos - ancho).toFixed(1)}px,0,0)`;
    },
  });
  return () => {
    medidor.disconnect();
    soltar?.();
  };
}
