"use client";

// Un solo bucle mueve todos los túneles visibles: mouse, dedo y bombo.
type Capa = { nodo: SVGPolygonElement; t: number; x: number; y: number };

const visibles = new Map<Element, Capa[]>();
let metaX = 0;
let metaY = 0;
let x = 0;
let y = 0;
let golpe = 0;
let cuadro = 0;
let vigia: IntersectionObserver | undefined;

export function golpear() {
  golpe = 1;
}

function animar(ms: number) {
  x += (metaX - x) * 0.07;
  y += (metaY - y) * 0.07;
  golpe *= 0.88;
  const dx = x + Math.sin(ms / 2600) * 0.22;
  const dy = y + Math.cos(ms / 3300) * 0.2;
  for (const capas of visibles.values())
    for (const { nodo, t, x: cx, y: cy } of capas)
      nodo.setAttribute(
        "transform",
        `translate(${(cx + dx * t * t * 17).toFixed(2)} ${(cy + dy * t * t * 15).toFixed(2)}) rotate(${(dx * t * 7).toFixed(2)}) scale(${(1 + golpe * 0.13 * t).toFixed(3)})`,
      );
  cuadro = visibles.size ? requestAnimationFrame(animar) : 0;
}

function preparar() {
  const tactil = matchMedia("(pointer: coarse)").matches;
  addEventListener(
    "pointermove",
    (e) => {
      metaX = (e.clientX / innerWidth) * 2 - 1;
      metaY = (e.clientY / innerHeight) * 2 - 1;
    },
    { passive: true },
  );
  if (tactil) addEventListener("scroll", () => (metaY = Math.sin(scrollY / 260)), { passive: true });
  return new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (!isIntersecting) {
        visibles.delete(target);
        continue;
      }
      const capas = [...target.querySelectorAll("polygon")].map((nodo) => ({
        nodo,
        t: Number(nodo.dataset.t),
        x: Number(nodo.dataset.x),
        y: Number(nodo.dataset.y),
      }));
      visibles.set(target, capas);
    }
    if (visibles.size && !cuadro) cuadro = requestAnimationFrame(animar);
  });
}

export function vigilar(svg: SVGSVGElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  vigia ??= preparar();
  vigia.observe(svg);
  return () => {
    vigia?.unobserve(svg);
    visibles.delete(svg);
  };
}
