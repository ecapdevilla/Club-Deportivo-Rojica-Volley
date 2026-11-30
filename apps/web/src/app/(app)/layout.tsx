import Link from "next/link";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const nav = [
    { href: "/dashboard", label: "Resumen" },
    { href: "/players", label: "Jugadores" },
    { href: "/attendance", label: "Asistencias" },
    { href: "/billing", label: "Cobros" },
    { href: "/reports", label: "Reportes" },
  ];
  return (
    <div className="min-h-screen grid grid-cols-[220px_1fr]">
      <aside className="border-r p-4 space-y-2">
        <div className="font-bold text-lg mb-4">Rojica Volley</div>
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="block px-3 py-2 rounded hover:bg-gray-100">
            {n.label}
          </Link>
        ))}
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
