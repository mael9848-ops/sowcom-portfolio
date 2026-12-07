import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOWCOM – Shaïna, chargée de communication",
  description: "Shaïna, chargée de communication : stratégie, contenus digitaux, événements, print et shootings photo pour les marques de mode et de lifestyle.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-dark text-light">
        {children}
      </body>
    </html>
  );
}
