import { useSupabaseData } from '../hooks/useSupabaseData';

export default function Pilares() {
  const { data: pilares, loading, error } = useSupabaseData('pilares', {
    order: 'id',
    ascending: true
  });

  if (loading) return <p className="p-8 text-center text-gray-400">Cargando pilares...</p>;
  if (error) return <p className="p-8 text-center text-red-500">Error: {error}</p>;

  return (
    <section id="pilares" className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-buap-azul-oscuro mb-4">
            Los 5 Pilares de Transformación
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Unidad de Vinculación en Inteligencia Estratégica
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pilares.map((pilar, index) => (
            <div 
              key={pilar.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col border-t-4 border-t-buap-azul-oscuro"
            >
              <div className="p-6 flex flex-col flex-1 relative">
                
                <div className="absolute top-2 right-4 text-6xl font-black text-gray-50 opacity-60 z-0 select-none">
                  {index + 1}
                </div>

                <div className="relative z-10">
                  <h3 className="font-bold text-xl text-buap-azul-oscuro mb-3 leading-tight pr-8">
                    {pilar.titulo}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {pilar.descripcion || 'Sin descripción disponible.'}
                  </p>
                </div>
                
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}