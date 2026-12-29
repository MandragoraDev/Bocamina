"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ENLACES = [
  { href: "/", texto: "Agenda", activo: (r: string) => r === "/" || r.startsWith("/evento/") },
  { href: "/djs", texto: "DJs", activo: (r: string) => r === "/djs" || r.startsWith("/dj/") },
  { href: "/publicar", texto: "Publicar", activo: (r: string) => r === "/publicar" },
];

export function Barra() {
  const ruta = usePathname();
  return (
    <nav
      aria-label="Principal"
      className="oscuro fixed inset-x-0 bottom-0 z-10 flex bg-tinta px-2 text-papel lg:sticky lg:top-0 lg:bottom-auto lg:px-(--margen)"
    >
      <Link href="/" className="mr-auto hidden py-[17px] font-titulo lg:block">
        Bocamina
      </Link>
      {ENLACES.map(({ href, texto, activo }) => (
        <Link
          key={href}
          href={href}
          aria-current={activo(ruta) ? "page" : undefined}
          className="min-h-[58px] flex-1 px-1.5 py-[17px] text-center font-medium aria-[current=page]:bg-hormigon aria-[current=page]:text-tinta lg:flex-none lg:px-[22px]"
        >
          {texto}
        </Link>
      ))}
    </nav>
  );
}
