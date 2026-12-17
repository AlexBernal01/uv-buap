import React from 'react';

export default function SobreNosotros() {
  return (
    <section className="py-12 sm:py-16 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-8 sm:space-y-12">
        
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-buap-azul-oscuro mb-4">
            Unidad de Vinculación en Inteligencia Estratégica (UVIE)
          </h1>
          <div className="inline-block bg-white px-5 sm:px-6 py-3 rounded-xl shadow-sm border border-gray-100">
            <p className="text-xs sm:text-sm text-gray-600 font-medium">
              <span className="font-bold text-buap-azul-oscuro">Desarrollado por:</span> Facultad de Administración
            </p>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              <span className="font-bold text-buap-azul-oscuro">Responsables:</span> M. C. María del Carmen Santiago Díaz y M. C. Ana Claudia Zenteno Vázquez
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-buap-azul-oscuro">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-buap-azul-oscuro mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-buap-azul-claro shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Misión
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Generar conocimiento aplicado e innovación para fortalecer la formación, la investigación y la toma de decisiones en organizaciones públicas, privadas y sociales.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-buap-azul-claro">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-buap-azul-oscuro mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-buap-azul-claro shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Visión
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Ser el nodo sectorial de inteligencia estratégica, analítica de datos e IA aplicada, logrando un impacto sectorial en Administración, Negocios, Gastronomía, Comercio Internacional y Gestión Pública.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-buap-azul-oscuro p-5 sm:p-6 text-white">
            <h2 className="font-display text-xl sm:text-2xl font-bold">Filosofía Operativa: Ejecución y Realismo</h2>
          </div>
          <div className="p-6 sm:p-8">
            <blockquote className="border-l-4 border-buap-azul-claro pl-4 italic text-gray-700 text-base sm:text-lg mb-6 bg-gray-50 py-3 rounded-r-lg">
              "La credibilidad del proyecto no vendrá de la amplitud de funciones, sino de la capacidad de entregar resultados concretos, visibles y medibles."
            </blockquote>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-center sm:text-left">
              Conectamos personas, conocimiento y tecnología para transformar nuestro entorno universitario.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="font-display text-2xl font-bold text-buap-azul-oscuro mb-3 text-center">
            Contacto UVIE
          </h2>
          <p className="text-sm sm:text-base text-gray-600 text-center max-w-3xl mx-auto mb-8">
            ¿Tienes una idea, un reto docente, una necesidad administrativa o una propuesta de innovación? En la UVIE estamos para escucharte, orientarte y construir soluciones contigo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 bg-buap-azul-claro/10 rounded-full flex items-center justify-center text-buap-azul-oscuro shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm sm:text-base">M. C. María del Carmen Santiago Díaz</p>
                  <p className="text-xs text-gray-500">Coordinadora</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <a href="mailto:marycarmen.santiago@correo.buap.mx" className="text-buap-azul-claro hover:underline break-all">
                    marycarmen.santiago@correo.buap.mx
                  </a>
                </p>
                <p className="text-xs text-gray-500">Ext. 4149</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 bg-buap-azul-claro/10 rounded-full flex items-center justify-center text-buap-azul-oscuro shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm sm:text-base">M. C. Ana Claudia Zenteno Vázquez</p>
                  <p className="text-xs text-gray-500">Coordinadora</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <a href="mailto:ana.zenteno@correo.buap.mx" className="text-buap-azul-claro hover:underline break-all">
                    ana.zenteno@correo.buap.mx
                  </a>
                </p>
                <p className="text-xs text-gray-500">Ext. 4149</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center space-y-1">
            <p className="text-xs sm:text-sm font-bold text-buap-azul-oscuro">
              Unidad de Vinculación en Inteligencia Estratégica (UVIE)
            </p>
            <p className="text-xs sm:text-sm text-gray-500">Facultad de Administración</p>
            <p className="text-xs sm:text-sm text-gray-500">Benemérita Universidad Autónoma de Puebla</p>
          </div>
        </div>

      </div>
    </section>
  );
}