import type { Metadata } from "next";
import { poppins, playfair, sourceSerif } from "./fuentes";
import { ProveedorCabecera } from "./contexto";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grupo editorial | Seis cabeceras, un mismo núcleo",
  description:
    "Portada, artículo y sección de un grupo editorial con seis diarios digitales construidos sobre una única base técnica.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${poppins.variable} ${playfair.variable} ${sourceSerif.variable}`}>
      <body>
        <ProveedorCabecera>{children}</ProveedorCabecera>
      </body>
    </html>
  );
}
