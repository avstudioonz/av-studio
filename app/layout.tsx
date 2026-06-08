import type { Metadata } from "next";
import "./globals.css";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AV Studio",
  description: "Estudio creativo de branding, fotografía y diseño web",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={montserrat.className}>
        <div className="scroll-smooth">
          {children}
        </div>
      </body>
    </html>
  );
}