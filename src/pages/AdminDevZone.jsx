import { useState, useEffect, useMemo } from 'react';

function useContadorAnimado(valorFinal, duracion = 700) {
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
        if (!res.ok) throw new Error('No se pudieron obtener las estadísticas');
        const data = await res.json();
        setStats(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    fetchStats();
    const intervalo = setInterval(fetchStats, 15000);
    return () => clearInterval(intervalo);
  }, []);

  const totalAnimado = useContadorAnimado(stats?.total ?? 0);
  const hoyAnimado = useContadorAnimado(stats?.hoy ?? 0);

  const { maxVisitas, porcentajeHoy, totalRutas } = useMemo(() => {
    const lista = stats?.porPagina ?? [];
    const max = lista.length ? Math.max(...lista.map((i) => i.visitas), 1) : 1;
    const total = stats?.total ?? 0;
    const hoy = stats?.hoy ?? 0;
    const pct = total > 0 ? Math.min(Math.round((hoy / total) * 100), 100) : 0;
    return {
      maxVisitas: max,
      porcentajeHoy: pct,
      totalRutas: lista.length
    };
  }, [stats]);

  const radio = 52;
  const circunferencia = 2 * Math.PI * radio;
  const dashOffset = circunferencia - (porcentajeHoy / 100) * circunferencia;

  if (cargando) {
    return (
      <div className="p-8 lg:p-12 max-w-6xl mx-auto">
        <p className="text-sm text-gray-400">Cargando métricas...</p>
      </div>
    );
  }

  return (
    <div className="p-8 lg:p-12 max-w-6xl mx-auto">
      <div className="mb-8 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-buap-azul-oscuro">
          Métricas de tráfico
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Resumen de accesos registrados en la plataforma.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border-l-4 border-red-500 text-sm">
          Error de conexión: {error}.
        </div>
      )}

      {stats && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Visitas totales
                </p>
                <p className="text-3xl font-bold text-buap-azul-oscuro mt-2 tabular-nums">
                  {totalAnimado.toLocaleString('es-MX')}
                </p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Visitas hoy
                </p>
                <p className="text-3xl font-bold text-buap-azul-oscuro mt-2 tabular-nums">
                  {hoyAnimado.toLocaleString('es-MX')}
                </p>
              </div>

              <div className="sm:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Peso de las visitas de hoy sobre el total
                  </p>
                  <span className="text-xs font-mono text-gray-500">
                    {stats.hoy} / {stats.total}
                  </span>
                </div>

                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-buap-azul-oscuro rounded-full transition-all duration-700 ease-out"
                    style={{ width: mounted ? `${porcentajeHoy}%` : '0%' }}
                  />
                </div>

                <div className="flex justify-between mt-2 text-xs text-gray-400">
                  <span>0%</span>
                  <span className="font-semibold text-buap-azul-oscuro">
                    {porcentajeHoy}% del total acumulado
                  </span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col items-center justify-center">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide self-start">
                Proporción diaria
              </p>

              <div className="relative w-36 h-36 my-4">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r={radio}
                    fill="none"
                    stroke="#f3f4f6"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={radio}
                    fill="none"
                    stroke="#0f2b46"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circunferencia}
                    strokeDashoffset={mounted ? dashOffset : circunferencia}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-buap-azul-oscuro tabular-nums">
                    {porcentajeHoy}%
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">
                    Hoy
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 text-center">
                Porcentaje calculado sobre el total de {stats.total.toLocaleString('es-MX')} visitas.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-buap-azul-oscuro">
                  Tráfico por página
                </h2>
                <p className="text-xs text-gray-400">
                  Comparativa directa entre rutas registradas.
                </p>
              </div>
              <span className="text-xs text-gray-500">
                {totalRutas} {totalRutas === 1 ? 'ruta' : 'rutas'}
              </span>
            </div>

            {totalRutas === 0 ? (
              <p className="p-8 text-sm text-gray-400 text-center">
                Aún no hay visitas registradas.
              </p>
            ) : (
              <div className="p-6 space-y-4">
                {stats.porPagina.map((item, index) => {
                  const porcentaje = Math.round((item.visitas / maxVisitas) * 100);

                  return (
                    <div key={item.pagina + index} className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-4 sm:col-span-3 font-mono text-xs sm:text-sm text-gray-700 truncate">
                        {item.pagina}
                      </span>

                      <div className="col-span-6 sm:col-span-7 h-6 bg-gray-100 rounded overflow-hidden">
                        <div
                          className="h-full bg-buap-azul-oscuro/85 rounded transition-all duration-700 ease-out"
                          style={{
                            width: mounted ? `${porcentaje}%` : '0%',
                            transitionDelay: `${index * 50}ms`
                          }}
                        />
                      </div>

                      <span className="col-span-2 text-right text-xs sm:text-sm font-semibold text-buap-azul-oscuro tabular-nums">
                        {item.visitas.toLocaleString('es-MX')}
                      </span>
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