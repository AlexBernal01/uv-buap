import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { useSupabaseData } from '../hooks/useSupabaseData';

import fondoBanner from '../assets/login-architecture.webp';

const ICONOS_PILARES = [
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>,
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
];

export default function Home() {
  const { data: pilares, loading: loadingPilares } = useSupabaseData('pilares', {
    order: 'id',
    ascending: true
  });
  const { data: productos } = useSupabaseData('productos');
  const { data: cursos } = useSupabaseData('cursos');

  const [noticias, setNoticias] = useState([]);

  useEffect(() => {
    const cargarNoticias = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'https://uv-buap.onrender.com';
        const respuesta = await fetch(`${API_URL}/noticias/tech`);
        if (respuesta.ok) {
          const data = await respuesta.json();
          setNoticias(data.data || []);
        }
      } catch (err) {
        console.error('Error cargando noticias:', err);
      }
    };
    cargarNoticias();
  }, []);

  const scrollStyles = {
    scrollbarWidth: 'thin',
    scrollbarColor: '#1e3a5f #e5e7eb'
  };

  return (
    <>
      <Hero />

      <section className="py-8 sm:py-12 bg-gray-50 min-h-screen animate-slide-in-right">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-8 space-y-6 sm:space-y-8">
              
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4 sm:mb-6 border-b border-gray-100 pb-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-buap-azul-oscuro">
                    Pilares Estratégicos
                  </h2>
                  <Link to="/pilares" className="text-xs sm:text-sm font-semibold text-buap-azul-claro hover:underline">
                    Ver detalle →
                  </Link>
                </div>

                {loadingPilares ? (
                  <p className="text-gray-400 text-sm">Cargando pilares...</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
                    {pilares.map((pilar, index) => {
                      let colStart = '';
                      if (pilares.length === 5) {
                        if (index === 3) colStart = 'lg:col-start-2 lg:col-span-2';
                        if (index === 4) colStart = 'lg:col-start-4 lg:col-span-2';
                      }

                      return (
                        <div
                          key={pilar.id}
                          className={`bg-white p-4 sm:p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center col-span-1 sm:col-span-1 lg:col-span-2 ${colStart}`}
                        >
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-buap-azul-oscuro/5 text-buap-azul-claro rounded-full flex items-center justify-center mb-2 sm:mb-3">
                            {ICONOS_PILARES[index % ICONOS_PILARES.length]}
                          </div>
                          <h3 className="font-bold text-xs sm:text-sm text-buap-azul-oscuro mb-1 sm:mb-2 leading-tight">
                            {pilar.titulo}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-gray-500 line-clamp-3">
                            {pilar.descripcion}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 animate-card-in">
                <div className="flex items-center justify-between mb-4 sm:mb-6 border-b border-gray-100 pb-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-buap-azul-oscuro">
                    Cursos Destacados
                  </h2>
                  <Link to="/cursos" className="text-xs sm:text-sm font-semibold text-buap-azul-claro hover:underline">
                    Ver todos →
                  </Link>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth" style={scrollStyles}>
                  {cursos.slice(0, 6).map((curso) => {
                    const urlDestino = curso.link_curso && curso.link_curso.trim() !== '' ? curso.link_curso : null;
                    return (
                      <div
                        key={curso.id}
                        className="w-[260px] sm:w-[280px] shrink-0 snap-start group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-200">
                          {curso.imagen_url ? (
                            <img
                              src={curso.imagen_url}
                              alt={curso.titulo}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-medium">
                              Sin imagen
                            </div>
                          )}
                        </div>
                        <div className="p-3.5 flex flex-col flex-1 justify-between">
                          <div>
                            <h3 className="font-semibold text-buap-azul-oscuro line-clamp-2 text-sm leading-tight">
                              {curso.titulo}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">
                              {curso.duracion}
                            </p>
                          </div>
                          {urlDestino ? (
                            <a
                              href={urlDestino}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block mt-2.5 text-xs font-semibold text-buap-azul-claro hover:underline"
                            >
                              Ir al curso →
                            </a>
                          ) : (
                            <span className="inline-block mt-2.5 text-xs font-semibold text-gray-400 cursor-not-allowed">
                              Próximamente
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 animate-card-in">
                <div className="flex items-center justify-between mb-4 sm:mb-6 border-b border-gray-100 pb-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-buap-azul-oscuro">
                    Productos
                  </h2>
                  <Link to="/productos" className="text-xs sm:text-sm font-semibold text-buap-azul-claro hover:underline">
                    Ver todas →
                  </Link>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth" style={scrollStyles}>
                  {productos.slice(0, 6).map((producto) => {
                    const etiquetas = producto.etiqueta ? producto.etiqueta.split(',').map((e) => e.trim()) : [];
                    const urlDestino = producto.url && producto.url.trim() !== '' ? producto.url : null;

                    return (
                      <div
                        key={producto.id}
                        className="w-[260px] sm:w-[280px] shrink-0 snap-start bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col border-t-4 border-t-buap-azul-oscuro"
                      >
                        <div className="relative aspect-[16/10] w-full bg-gray-100 overflow-hidden">
                          {producto.imagen_url ? (
                            <img
                              src={producto.imagen_url}
                              alt={producto.nombre}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-medium bg-gray-50">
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

                        <div className="p-4 flex flex-col flex-1">
                          <h3 className="font-bold text-base text-buap-azul-oscuro line-clamp-2 leading-tight mb-2">
                            {producto.nombre}
                          </h3>

                          {etiquetas.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-2">
                              {etiquetas.map((et, i) => (
                                <span
                                  key={i}
                                  className="bg-gray-100 text-gray-600 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                                >
                                  {et}
                                </span>
                              ))}
                            </div>
                          )}

                          <p className="text-xs text-gray-600 mb-3 line-clamp-2 flex-1">
                            {producto.descripcion}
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
              </div>

            </div>

            <div className="lg:col-span-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden lg:sticky lg:top-4">
                <div className="bg-buap-azul-oscuro p-4">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    Últimas Noticias
                  </h2>
                </div>
                <div className="p-4 space-y-4 max-h-[400px] lg:max-h-[800px] overflow-y-auto">
                  {noticias.length > 0 ? (
                    noticias.map((noticia, idx) => (
                      <a
                        key={idx}
                        href={noticia.enlace}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex gap-3 group border-b border-gray-50 pb-4 last:border-0 last:pb-0"
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
                          {noticia.imagen ? (
                            <img
                              src={noticia.imagen}
                              alt={noticia.titulo}
                              className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                            />
                          ) : (
                            <span className="text-[10px] text-gray-400 font-bold text-center px-1">
                              Sin imagen
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] text-blue-500 font-bold block mb-1 uppercase tracking-wider">
                            {noticia.fecha}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-gray-800 leading-tight line-clamp-3 group-hover:text-buap-azul-claro transition">
                            {noticia.titulo}
                          </h4>
                        </div>
                      </a>
                    ))
                  ) : (
                    <p className="text-gray-400 text-sm">
                      Cargando noticias o no hay disponibles.
                    </p>
                  )}
                </div>
                <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
                  <Link to="/noticias" className="text-xs sm:text-sm font-semibold text-buap-azul-oscuro hover:underline">
                    Ver todas las noticias →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 sm:mt-12 rounded-2xl overflow-hidden shadow-xl">
            <img src={fondoBanner} alt="Fondo Banner" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-buap-azul-oscuro/95 via-buap-azul-oscuro/80 to-buap-azul-claro/60"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-6 sm:p-8 md:p-12 gap-6 sm:gap-8">
              <div className="w-full md:w-3/5 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
                  Descubre el Banco de Prompts
                </h2>
                <p className="text-white/80 text-sm sm:text-base md:text-lg">
                  Acelera tu trabajo con plantillas de inteligencia artificial diseñadas específicamente para nuestra comunidad universitaria.
                </p>
              </div>

              <div className="w-full md:w-2/5 flex flex-col gap-3 sm:gap-4 items-center md:items-end justify-center">
                <Link
                  to="/banco-prompters"
                  className="w-full sm:w-64 bg-transparent border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold hover:bg-white hover:text-buap-azul-oscuro hover:scale-105 transition-all shadow-lg text-center text-sm sm:text-base"
                >
                  Para Profesores
                </Link>
                <Link
                  to="/banco-asistentes"
                  className="w-full sm:w-64 bg-transparent border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold hover:bg-white hover:text-buap-azul-oscuro hover:scale-105 transition-all shadow-lg text-center text-sm sm:text-base"
                >
                  Para Asistencia Secretarial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}