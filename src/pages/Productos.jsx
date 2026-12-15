import { useEffect, useState } from 'react';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchDatos = async () => {
      try {
        const resProd = await fetch(`${API_URL}/productos`);
        if (!resProd.ok) throw new Error('Error al cargar las instituciones');
        const dataProd = await resProd.json();
        setProductos(dataProd);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDatos();
  }, [API_URL]);

  if (loading) return <p className="p-8 text-center text-gray-400">Cargando productos...</p>;
  if (error) return <p className="p-8 text-center text-red-500">Error: {error}</p>;

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-buap-azul-oscuro mb-2">
            Instituciones Aliadas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explora las instituciones vinculadas a la UVIE y visita su sitio oficial.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {productos.map((producto) => {
            const listaEtiquetas = producto.etiqueta
              ? producto.etiqueta.split(',').map(e => e.trim()).filter(Boolean)
              : [];

            const urlDestino = producto.url && producto.url.trim() !== '' ? producto.url : null;

            return (
              <div
                key={producto.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col border-t-4 border-t-buap-azul-oscuro"
              >
                <div className="relative h-36 w-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  {producto.imagen_url ? (
                    <img
                      src={producto.imagen_url}
                      alt={producto.nombre}
                      className="w-full h-full object-contain p-3"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm font-medium bg-gray-50">
                      Sin logo
                    </div>
                  )}
                  {producto.categoria && (
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-buap-azul-oscuro/90 text-white px-2 py-1 rounded shadow-sm backdrop-blur-sm">
                        {producto.categoria}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-buap-azul-oscuro line-clamp-2 leading-tight mb-2">
                    {producto.nombre}
                  </h3>

                  {listaEtiquetas.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {listaEtiquetas.map((et, i) => (
                        <span
                          key={i}
                          className="bg-gray-100 text-gray-600 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                        >
                          {et}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-gray-600 mb-4 line-clamp-3 flex-1">
                    {producto.descripcion || 'Sin descripción disponible.'}
                  </p>

                  {urlDestino ? (
                    <a
                      href={urlDestino}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center bg-gray-50 text-buap-azul-oscuro border border-gray-200 font-semibold py-2 px-3 rounded-lg hover:bg-buap-azul-oscuro hover:text-white transition-colors text-xs mt-auto"
                    >
                      Visitar sitio →
                    </a>
                  ) : (
                    <span className="w-full text-center bg-gray-50 text-gray-400 border border-gray-200 font-semibold py-2 px-3 rounded-lg text-xs mt-auto cursor-not-allowed">
                      Próximamente
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {productos.length === 0 && (
          <p className="text-center text-gray-500 mt-12">
            Aún no hay instituciones registradas.
          </p>
        )}
      </div>
    </section>
  );
}