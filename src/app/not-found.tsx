import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="margen pt-14 pb-20">
      <h1 className="text-[clamp(38px,6vw,96px)]">Esta galería no lleva a ningún lado</h1>
      <p className="mt-4 max-w-[52ch]">El evento o DJ que buscas no existe o cambió de dirección.</p>
      <Link href="/" className="boton max-w-[420px]">
        Ir a la agenda
      </Link>
    </section>
  );
}
