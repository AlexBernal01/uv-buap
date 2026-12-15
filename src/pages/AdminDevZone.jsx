import { useState, useEffect, useMemo } from 'react';

function useContadorAnimado(valorFinal, duracion = 900) {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (valorFinal === null || valorFinal === undefined) return;
    let inicio = null;
    let frameId;

    const animar = (timestamp) => {
      if (!inicio) inicio = timestamp;
      const progreso = Math.min((timestamp - inicio) / duracion, 1);
      const suavizado = 1 - Math.pow(1 - progreso, 3);
      setValor(Math.round(suavizado * valorFinal));
      if (progreso < 1) frameId = requestAnimationFrame(animar);
    };

    frameId = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(frameId);
  }, [valorFinal, duracion]);

  return valor;
}

export default function AdminDevZone() {
  const [stats, setStats] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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

  const totalAnimado = useContadorAnimado(stats?.total ?? 0);
  const hoyAnimado = useContadorAnimado(stats?.hoy ?? 0);

  const maxVisitas = useMemo(() => {
    if (!stats?.porPagina?.length) return 1;
    return Math.max(...stats.porPagina.map((item) => item.visitas), 1);
  }, [stats]);

  if (cargando) {
    return (
      <div className="p-12 max-w-6xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-7 w-56 bg-gray-200 rounded" />
          <div className="h-4 w-72 bg-gray-100 rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
            <div className="h-28 bg-white rounded-xl border border-gray-100" />
            <div className="h-28 bg-white rounded-xl border border-gray-100" />
          </div>
          <div className="h-64 bg-white rounded-xl border border-gray-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 lg:p-12 max-w-6xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-buap-azul-oscuro">
            Dev Zone · Tráfico
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Estadísticas de visitas registradas en la plataforma.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Datos en tiempo real
        </span>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 border-l-4 border-red-500 text-sm">
          Error de conexión: {error}.
        </div>
      )}

      {stats && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-200 shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-buap-azul-claro/10" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Visitas totales
                  </p>
                  <span className="w-8 h-8 rounded-lg bg-buap-azul-oscuro/5 text-buap-azul-oscuro flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </span>
                </div>
                <p className="text-4xl font-extrabold text-buap-azul-oscuro mt-3 tabular-nums">
                  {totalAnimado.toLocaleString('es-MX')}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  Acumulado histórico
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white rounded-2xl border border-gray-200 shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-emerald-500/10" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Visitas hoy
                  </p>
                  <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </span>
                </div>
                <p className="text-4xl font-extrabold text-buap-azul-oscuro mt-3 tabular-nums">
                  {hoyAnimado.toLocaleString('es-MX')}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  Registro del día actual
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-buap-azul-oscuro">
                  Páginas más visitadas
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Distribución proporcional según el total de rutas registradas
                </p>
              </div>
              <span className="text-xs font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-full">
                {stats.porPagina.length} rutas
              </span>
            </div>

            {stats.porPagina.length === 0 ? (
              <p className="p-8 text-sm text-gray-400 text-center">
                Aún no hay visitas registradas.
              </p>
            ) : (
              <div className="divide-y divide-gray-100">
                {stats.porPagina.map((item, index) => {
                  const porcentaje = Math.round((item.visitas / maxVisitas) * 100);
                  const esTop = index === 0;

                  return (
                    <div
                      key={item.pagina + index}
                      className="px-6 py-4 hover:bg-gray-50/70 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-6 h-6 shrink-0 rounded-md text-xs font-bold flex items-center justify-center ${
                              esTop
                                ? 'bg-buap-azul-oscuro text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <span className="font-mono text-sm text-gray-700 truncate">
                            {item.pagina}
                          </span>
                        </div>

                        <span className="text-sm font-bold text-buap-azul-oscuro shrink-0 tabular-nums">
                          {item.visitas.toLocaleString('es-MX')}{' '}
                          {item.visitas === 1 ? 'visita' : 'visitas'}
                        </span>
                      </div>

                      <div className="ml-9 w-[calc(100%-2.25rem)] h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-buap-azul-oscuro to-buap-azul-claro transition-all duration-700 ease-out"
                          style={{
                            width: mounted ? `${porcentaje}%` : '0%',
                            transitionDelay: `${index * 60}ms`
                          }}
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