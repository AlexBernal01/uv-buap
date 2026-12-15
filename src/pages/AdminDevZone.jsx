import { useState, useEffect } from 'react';

export default function AdminDevZone() {
  const [stats, setStats] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/visitas/stats`);
        if (!res.ok) throw new Error('Error al obtener estadísticas');
        const data = await res.json();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    fetchStats();
  }, []);

  if (cargando) {
    return (
      <div className="p-10 text-center text-sm text-gray-400">
        Cargando estadísticas de visitas...
      </div>
    );
  }

  const maxVisitas = stats?.porPagina?.length
    ? Math.max(...stats.porPagina.map((item) => item.visitas), 1)
    : 1;

  return (
    <div className="p-8 lg:p-12 max-w-6xl mx-auto">
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-buap-azul-oscuro">
          Métricas de tráfico
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Registro de visitas a la plataforma.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border-l-4 border-red-500 text-sm">
          Error de conexión: {error}.
        </div>
      )}

      {stats && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white px-6 py-5 rounded-xl border border-gray-200 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Visitas totales
              </p>
              <p className="text-3xl font-bold text-buap-azul-oscuro mt-1">
                {stats.total}
              </p>
            </div>

            <div className="bg-white px-6 py-5 rounded-xl border border-gray-200 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Visitas hoy
              </p>
              <p className="text-3xl font-bold text-buap-azul-oscuro mt-1">
                {stats.hoy}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-buap-azul-oscuro">
                Páginas más visitadas
              </h2>
              <span className="text-xs text-gray-400">
                {stats.porPagina.length} rutas registradas
              </span>
            </div>

            {stats.porPagina.length === 0 ? (
              <p className="p-6 text-sm text-gray-400">
                Aún no hay visitas registradas.
              </p>
            ) : (
              <div className="divide-y divide-gray-100">
                {stats.porPagina.map((item, index) => {
                  const porcentaje = Math.round((item.visitas / maxVisitas) * 100);

                  return (
                    <div
                      key={index}
                      className="px-6 py-4 hover:bg-gray-50/70 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="font-mono text-sm text-gray-700 truncate">
                          {item.pagina}
                        </span>
                        <span className="text-sm font-semibold text-buap-azul-oscuro shrink-0">
                          {item.visitas} {item.visitas === 1 ? 'visita' : 'visitas'}
                        </span>
                      </div>

                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-buap-azul-oscuro rounded-full"
                          style={{ width: `${porcentaje}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}