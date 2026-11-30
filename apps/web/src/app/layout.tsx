import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Club Deportivo Rojica Volley",
  description: "Gestión integral del club de voleibol.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
