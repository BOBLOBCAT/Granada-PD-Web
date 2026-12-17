import Link from "next/link";

const links = [
  { href: "/guias", label: "Centro de guías", description: "Documentación y tutoriales" },
  { href: "/comunidad", label: "Comunidad", description: "Discord, equipo y eventos" },
  { href: "/soporte", label: "Soporte", description: "Ayuda y resolución de problemas" },
  { href: "/solicitudes", label: "Solicitudes", description: "Únete al equipo" },
  { href: "/normativa", label: "Normativa", description: "Reglas y documentación oficial" },
  { href: "/estado", label: "Estado", description: "Estado de los servicios" },
];

export function QuickLinks() {
  return (
    <section className="border-b border-[#2A2A2A] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px]">
        <p className="mb-12 font-mono text-xs uppercase tracking-[0.2em] text-[#555555]">
          05 — Accesos rápidos
        </p>
        <div className="grid gap-px bg-[#2A2A2A] sm:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group bg-[#0E0E0E] p-8 transition-colors hover:bg-[#1A1A1A]"
            >
              <h3 className="text-lg font-bold uppercase tracking-tight text-[#F5F5F5] group-hover:text-[#FFDF00]">
                {item.label}
              </h3>
              <p className="mt-1 text-sm text-[#777777]">
                {item.description}
              </p>
              <span className="mt-4 inline-block font-mono text-xs text-[#555555] group-hover:text-[#FFDF00]">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
