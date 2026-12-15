import { Geist, Geist_Mono } from "next/font/google";
import Cabecera from "@/components/Cabecera";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Pokédex",
    template: "%s · Pokédex",
  },
  description: "Mi Pokédex con Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Cabecera />

        {children}

        <footer className="border-t border-gray-200 p-4 text-center text-sm">
          Datos de{" "}
          <a
            href="https://pokeapi.co"
            className="text-blue-600 underline"
          >
            PokéAPI
          </a>
        </footer>
      </body>
    </html>
  );
}
