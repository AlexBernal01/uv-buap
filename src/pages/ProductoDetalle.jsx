import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchDatos = async () => {
      try {
        setLoading(true);
        
        const resProd = await fetch(`${API_URL}/productos/${id}`);
        if (!resProd.ok) throw new Error('No se pudo cargar el producto');
        const prod = await resProd.json();

        setProducto(prod);

        let idsCursos = [];
        try {
          idsCursos = typeof prod.cursos_incluidos === 'string' 
            ? JSON.parse(prod.cursos_incluidos) 
            : (prod.cursos_incluidos || []);
        } catch (e) { idsCursos = []; }

        if (idsCursos.length > 0) {
          const resCursos = await fetch(`${API_URL}/cursos`);
          if (resCursos.ok) {
            const todosLosCursos = await resCursos.json();
            const cursosDelProducto = todosLosCursos.filter(curso => idsCursos.includes(curso.id));
            setCursos(cursosDelProducto);
          }
        }

      } catch (err) {
        console.error(err);
        setError(err.message || 'Error de conexión');
      } finally {
        setLoading(false);
      }
    };

    fetchDatos();
  }, [id, API_URL]);

  if (loading) return <p className="p-8 text-center text-gray-400">Cargando producto...</p>;
  if (error) return <p className="p-8 text-center text-red-500">Error: {error}</p>;
  if (!producto) return <p className="p-8 text-center text-red-500">Producto no encontrado.</p>;

  const listaEtiquetas = producto.etiqueta ? producto.etiqueta.split(',').map(e => e.trim()) : [];

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/productos" className="text-sm text-buap-azul-claro hover:underline font-semibold mb-6 inline-block">
          ← Volver a los Productos
        </Link>

        {/* Banner con Imagen */}
        <div className="bg-white rounded-xl shadow-sm mb-10 border-t-4 border-buap-azul-oscuro overflow-hidden">
          {producto.imagen_url && (
             <div className="w-full h-64 md:h-80 bg-gray-200">
               <img src={producto.imagen_url} alt={producto.nombre} className="w-full h-full object-cover" />
             </div>
          )}
          
          <div className="p-8 relative">
            {producto.categoria && (
              <span className="text-xs font-bold uppercase tracking-wider text-buap-azul-claro mb-2 block">
                {producto.categoria}
              </span>
            )}
            <h1 className="font-display text-4xl font-bold text-buap-azul-oscuro mb-4">
              {producto.nombre}
            </h1>
            
            {listaEtiquetas.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {listaEtiquetas.map((et, i) => (
                  <span key={i} className="text-xs bg-gray-200 text-gray-700 font-bold px-3 py-1 rounded-full uppercase">
                    {et}
                  </span>
                ))}
              </div>
            )}

            <p className="text-gray-700 text-lg whitespace-pre-wrap">
              {producto.descripcion}
            </p>
          </div>
        </div>

        {/* Lista de Cursos */}
        <div>
          <h2 className="font-display text-2xl font-bold text-buap-azul-oscuro mb-6 flex items-center gap-2">
            <span className="bg-buap-azul-oscuro text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">
              {cursos.length}
            </span>
            Cursos en este producto
          </h2>
          
          {cursos.length === 0 ? (
            <p className="text-gray-500 bg-white p-6 rounded-lg text-center shadow-sm">
              Este producto aún no tiene cursos asignados.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cursos.map((curso) => (
                <div key={curso.id} className="bg-white rounded-lg shadow-sm border border-gray-100 flex overflow-hidden hover:shadow-md transition">
                  <div className="w-1/3 min-h-[120px] bg-gray-200">
                    <img 
                      src={curso.imagen_url || 'https://via.placeholder.com/150?text=Curso'} 
                      alt={curso.titulo} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 w-2/3 flex flex-col justify-center">
                    <span className="text-xs text-buap-azul-claro font-bold mb-1">{curso.carrera}</span>
                    <h3 className="font-bold text-buap-azul-oscuro line-clamp-2 leading-tight">{curso.titulo}</h3>
                    <p className="text-xs text-gray-500 mt-2 mb-3">⏱ {curso.duracion || 'Duración variable'}</p>
                    
                    {curso.link_curso ? (
                      <a 
                        href={curso.link_curso} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="mt-auto inline-block text-sm font-semibold text-white bg-buap-azul-oscuro text-center py-1.5 px-3 rounded hover:bg-buap-azul-claro transition"
                      >
                        Entrar al curso →
                      </a>
                    ) : (
                      <span className="mt-auto text-sm text-gray-400 font-medium">Próximamente</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}