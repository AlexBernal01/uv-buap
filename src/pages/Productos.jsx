import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch(`${API_URL}/productos`);
        if (!res.ok) throw new Error('Error al cargar los productos');
        const data = await res.json();
        setProductos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProductos();
  }, [API_URL]);

  if (loading) return <p className="p-8 text-center text-gray-400">Cargando productos...</p>;
  if (error) return <p className="p-8 text-center text-red-500">Error: {error}</p>;

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-buap-azul-oscuro mb-2">
            Nuestros Productos
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explora nuestras agrupaciones de cursos diseñadas para llevarte paso a paso por un tema de interés.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productos.map((producto) => {
            let numCursos = 0;
            try {
              const cursos = typeof producto.cursos_incluidos === 'string' 
                ? JSON.parse(producto.cursos_incluidos) 
                : producto.cursos_incluidos;
              numCursos = cursos?.length || 0;
            } catch (e) {}

            // Separamos las etiquetas
            const listaEtiquetas = producto.etiqueta ? producto.etiqueta.split(',').map(e => e.trim()) : [];

            return (
              <div key={producto.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col border-t-4 border-t-buap-azul-oscuro">
                
                {/* Imagen de portada (si existe) */}
                {producto.imagen_url ? (
                  <div className="relative h-48 w-full bg-gray-200">
                    <img src={producto.imagen_url} alt={producto.nombre} className="w-full h-full object-cover" />
                    {producto.categoria && (
                      <div className="absolute top-4 left-4">
                        <span className="text-xs font-bold uppercase tracking-wider bg-buap-azul-oscuro text-white px-3 py-1 rounded-sm shadow-sm">
                          {producto.categoria}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="pt-6 px-6 pb-0 flex justify-between items-start">
                     {producto.categoria && (
                      <span className="text-xs font-bold uppercase tracking-wider text-buap-azul-claro">
                        {producto.categoria}
                      </span>
                    )}
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-2xl text-buap-azul-oscuro mb-2 line-clamp-2 leading-tight">
                    {producto.nombre}
                  </h3>
                  
                  {/* Etiquetas (Chips) */}
                  {listaEtiquetas.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {listaEtiquetas.map((et, i) => (
                        <span key={i} className="text-[10px] uppercase font-bold bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                          {et}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-sm text-buap-azul-claro font-semibold mb-4">
                    📚 Incluye {numCursos} {numCursos === 1 ? 'curso' : 'cursos'}
                  </p>

                  <p className="text-gray-600 text-sm mb-8 line-clamp-4 flex-1">
                    {producto.descripcion || 'Sin descripción disponible.'}
                  </p>
                  
                  <Link 
                    to={`/productos/${producto.id}`}
                    className="w-full block text-center bg-gray-50 text-buap-azul-oscuro border border-gray-200 font-semibold py-3 px-4 rounded-lg hover:bg-buap-azul-oscuro hover:text-white transition-colors duration-300"
                  >
                    Ver cursos del producto →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}