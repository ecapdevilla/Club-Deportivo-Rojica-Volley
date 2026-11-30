export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Resumen</h1>
      <div className="grid grid-cols-4 gap-4">
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Jugadores activos</div><div className="text-2xl font-bold">58</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Asistencia promedio</div><div className="text-2xl font-bold">86%</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Recaudo del mes</div><div className="text-2xl font-bold">$4.2M</div></div>
        <div className="border rounded p-4"><div className="text-sm text-gray-500">Morosos</div><div className="text-2xl font-bold">7</div></div>
      </div>
      <p className="text-sm text-gray-500">Datos de ejemplo. Conectar a Supabase en la Fase 1.</p>
    </div>
  );
}
