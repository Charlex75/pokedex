import { Geist } from "next/font/google";
import Cabecera from "@/components/Cabecera";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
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
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-100 text-zinc-900">
        <Cabecera />

        {children}

        <footer className="border-t-4 border-pokedex bg-zinc-900 p-4 text-center text-sm text-zinc-300">
          Datos de{" "}
          <a
            href="https://pokeapi.co"
            className="font-semibold text-white underline underline-offset-4 hover:text-lente"
          >
            PokéAPI
          </a>
        </footer>
      </body>
    </html>
  );
}
