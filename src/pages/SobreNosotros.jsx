import React from 'react';

export default function SobreNosotros() {
  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-12">
        
        {/* Encabezado Principal */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-buap-azul-oscuro mb-4">
            Unidad de Vinculación en Inteligencia Estratégica (UVIE)
          </h1>
          <p className="text-xl text-buap-azul-claro font-semibold mb-6">
            Acelerando la transformación digital en la Facultad de Administración
          </p>
          <div className="inline-block bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600 font-medium">
              <span className="font-bold text-buap-azul-oscuro">Institución:</span> Benemérita Universidad Autónoma de Puebla
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-bold text-buap-azul-oscuro">Responsables:</span> M. C. María del Carmen Santiago Díaz y M. C. Ana Claudia Zenteno Vázquez
            </p>
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Misión */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-buap-azul-oscuro">
            <h2 className="font-display text-2xl font-bold text-buap-azul-oscuro mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-buap-azul-claro" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="Mục tiêu... (icono)"></path></svg>
              Misión
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Generar conocimiento aplicado e innovación para fortalecer la formación, la investigación y la toma de decisiones en organizaciones públicas, privadas y sociales.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-buap-azul-claro">
            <h2 className="font-display text-2xl font-bold text-buap-azul-oscuro mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-buap-azul-claro" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
              Visión
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Ser el nodo sectorial de inteligencia estratégica, analítica de datos e IA aplicada, logrando un impacto sectorial en Administración, Negocios, Gastronomía, Comercio Internacional y Gestión Pública.
            </p>
          </div>
        </div>

        {/* Filosofía Operativa */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-buap-azul-oscuro p-6 text-white">
            <h2 className="font-display text-2xl font-bold">Filosofía Operativa: Ejecución y Realismo</h2>
          </div>
          <div className="p-8">
            <blockquote className="border-l-4 border-buap-azul-claro pl-4 italic text-gray-700 text-lg mb-6 bg-gray-50 py-3 rounded-r-lg">
              "La credibilidad del proyecto no vendrá de la amplitud de funciones, sino de la capacidad de entregar resultados concretos, visibles y medibles."
            </blockquote>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-buap-azul-oscuro mb-2">El Enfoque</h3>
                <p className="text-sm text-gray-600">12 meses con resultados palpables y reportes trimestrales.</p>
              </div>
              <div>
                <h3 className="font-bold text-buap-azul-oscuro mb-2">El Motor</h3>
                <p className="text-sm text-gray-600">Unidad operada por docentes de la Facultad, apoyadas por una red estratégica.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Estructura Operativa */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="font-display text-2xl font-bold text-buap-azul-oscuro mb-6 border-b border-gray-100 pb-2">
            Estructura Operativa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-buap-azul-oscuro text-white flex items-center justify-center font-bold shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-gray-800">Dirección y Coordinación</h4>
                  <p className="text-sm text-gray-600">Director y Coordinador General (Planeación, Vinculación, Relación AURA, Recursos) / Coordinador Técnico (Herramientas, Dashboards, IA Generativa, Datos).</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-buap-azul-claro text-white flex items-center justify-center font-bold shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-gray-800">Enlace Académico</h4>
                  <p className="text-sm text-gray-600">Coordinadores de Carrera, Coordinador de Educación Continua y Secretarios (Académico, Investigación, Administrativo).</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <h4 className="font-bold text-buap-azul-oscuro mb-2 flex items-center gap-2">
                <svg className="w-5 h-5 text-buap-azul-claro" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                Función de la Red de Apoyo
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                Actúan exclusivamente como detectores de necesidades, validadores y facilitadores.
              </p>
              <span className="inline-block bg-buap-azul-oscuro text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Cero carga operativa
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
          <h2 className="font-display text-2xl font-bold text-buap-azul-oscuro mb-4">
            Contacto UVIE
          </h2>
          <p className="text-gray-600 mb-6">
            Para más información sobre nuestros productos insignia, talleres y vinculación, ponte en contacto con las coordinadoras del proyecto.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-buap-azul-claro/10 rounded-full flex items-center justify-center text-buap-azul-oscuro">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">M. C. María del Carmen Santiago Díaz</p>
                <p className="text-sm text-gray-500">Coordinadora</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-buap-azul-claro/10 rounded-full flex items-center justify-center text-buap-azul-oscuro">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">M. C. Ana Claudia Zenteno Vázquez</p>
                <p className="text-sm text-gray-500">Coordinadora</p>
              </div>
            </div>
          </div>
          {/* Nota: El PDF no proporciona correos electrónicos explícitos, por lo que se omite el mailto para no inventar datos */}
        </div>

      </div>
    </section>
  );
}