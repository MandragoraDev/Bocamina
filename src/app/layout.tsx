import type { Metadata } from "next";
import { Dela_Gothic_One, Golos_Text } from "next/font/google";
import { Barra } from "@/componentes/barra";
import { ProveedorSonido } from "@/componentes/sonido";
import "./globals.css";

const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], variable: "--font-dela" });
const golos = Golos_Text({ subsets: ["latin"], variable: "--font-golos" });

const descripcion = "Agenda techno de Bolivia: próximas fechas, lugares secretos y DJs emergentes. Concepto con datos de ejemplo.";

export const metadata: Metadata = {
  title: { default: "Bocamina, agenda techno de Bolivia", template: "%s | Bocamina" },
  description: descripcion,
  openGraph: { title: "Bocamina", description: descripcion, locale: "es_BO", type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${dela.variable} ${golos.variable}`}>
      <body>
        <p className="margen bg-tinta py-2 text-sm text-papel">Concepto con datos de ejemplo. Los eventos y DJs son inventados.</p>
        <ProveedorSonido>
          <Barra />
          <main>{children}</main>
        </ProveedorSonido>
        <footer className="oscuro margen mt-auto flex flex-wrap items-center justify-between gap-x-7 gap-y-1.5 bg-tinta pt-[26px] pb-[84px] text-papel lg:pb-[26px]">
          <span>Bocamina, agenda techno de Bolivia</span>
          <span>
            Desarrollado por{" "}
            <a href="https://portfolio-alpha-ivory-54.vercel.app" className="inline-block py-2.5 font-bold underline hover:text-rosa">
              MandragoraDev
            </a>
          </span>
        </footer>
      </body>
    </html>
  );
}
