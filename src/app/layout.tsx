import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pratica 2 - CRUD simples",
  description: "App de cadastro e listar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <body>
        {children}
      </body>
    </html>
  );
}
