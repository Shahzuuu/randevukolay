import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RandevuKolay — İşletmenizin randevu merkezi",
  description: "Randevularınızı, müşterilerinizi ve işletmenizi tek yerden yönetin.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}