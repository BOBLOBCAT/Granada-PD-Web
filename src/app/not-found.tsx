import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — No encontrado",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center border-b border-[#2A2A2A] px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#555555]">
          Error
        </p>
        <h1 className="mt-4 text-8xl font-black uppercase tracking-tighter text-[#FFDF00] sm:text-9xl">
          404
        </h1>
        <p className="mt-4 text-lg font-bold uppercase tracking-tight text-[#F5F5F5]">
          Página no encontrada
        </p>
        <p className="mt-2 text-sm text-[#777777]">
          La ruta que buscas no existe o ha sido movida.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-sm bg-[#FFDF00] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors hover:bg-[#E5C900]"
          >
            Volver al inicio
          </Link>
          <Link
            href="/soporte"
            className="rounded-sm border border-[#3A3A3A] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#F5F5F5] transition-colors hover:border-[#FFDF00] hover:text-[#FFDF00]"
          >
            Soporte
          </Link>
        </div>
      </div>
    </div>
  );
}
