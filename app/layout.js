import "@/app/globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"]
});

export const metadata = {
  title: "Eje 360 | Soluciones Inmobiliarias",
  description:
    "Volante digital de Eje 360 con servicios de compra y venta de inmuebles."
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={font.className}>{children}</body>
    </html>
  );
}
