import { useState, useEffect, useMemo } from 'react';
import {
  obtenerPlantillas,
  guardarPlantillas,
  restaurarPlantillasBase
} from '../data/promptStore';

const ESTADO_INICIAL = {
  id: '',
  area: 'profesores',
  categoria: '',
  titulo: '',
  texto: ''
};

export default function AdminPrompts() {
  const [plantillas, setPlantillas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroArea, setFiltroArea] = useState('todas');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState(ESTADO_INICIAL);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    setPlantillas(obtenerPlantillas());
  }, []);

  const actualizarLista = (nuevaLista) => {
    setPlantillas(nuevaLista);
    guardarPlantillas(nuevaLista);
  };

  const categorias = useMemo(() => {
    return [...new Set(plantillas.map((p) => p.categoria).filter(Boolean))].sort();
  }, [plantillas]);

  const filtradas = useMemo(() => {
    return plantillas.filter((p) => {
      const coincideArea =
        filtroArea === 'todas' ||
        (filtroArea === 'profesores' && p.area !== 'asistentes') ||
        (filtroArea === 'asistentes' && p.area === 'asistentes');

      const textoBusqueda = busqueda.toLowerCase();
      const coincideBusqueda =
        !textoBusqueda ||
        p.titulo.toLowerCase().includes(textoBusqueda) ||
        p.categoria.toLowerCase().includes(textoBusqueda) ||
        p.texto.toLowerCase().includes(textoBusqueda);

      return coincideArea && coincideBusqueda;
    });
  }, [plantillas, filtroArea, busqueda]);

  const abrirModal = (plantilla = null) => {
    if (plantilla) {
      setEditando(plantilla.id);
      setFormData({
        id: plantilla.id,
        area: plantilla.area === 'asistentes' ? 'asistentes' : 'profesores',
        categoria: plantilla.categoria || '',
        titulo: plantilla.titulo || '',
        texto: plantilla.texto || ''
      });
    } else {
      setEditando(null);
      setFormData(ESTADO_INICIAL);
    }
    setModalAbierto(true);
  };

  const handleEliminar = (id) => {
    if (!window.confirm('¿Eliminar esta plantilla de prompt?')) return;
    const nueva = plantillas.filter((p) => p.id !== id);
    actualizarLista(nueva);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const base = {
      area: formData.area,
      categoria: formData.categoria.trim(),
      titulo: formData.titulo.trim(),
      texto: formData.texto.trim()
    };

    if (editando) {
      const nueva = plantillas.map((p) =>
        p.id === editando ? { ...p, ...base } : p
      );
      actualizarLista(nueva);
    } else {
      const slug = base.titulo
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const nuevoId = `${formData.area === 'asistentes' ? 'asis' : 'prof'}-${slug || Date.now()}`;
      const nueva = [
        ...plantillas,
        {
          id: nuevoId,
          ...(formData.area === 'asistentes' ? { area: 'asistentes' } : {}),
          ...base
        }
      ];
      actualizarLista(nueva);
    }

    setModalAbierto(false);
    setEditando(null);
    setFormData(ESTADO_INICIAL);
  };

  const handleRestaurar = () => {
    if (!window.confirm('¿Restaurar todas las plantillas originales? Se perderán tus cambios locales.')) return;
    const base = restaurarPlantillasBase();
    setPlantillas(base);
  };

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-buap-azul-oscuro">Gestión de Prompts</h1>
          <p className="text-gray-500 mt-2">
            Administra las plantillas de Banco de Prompts para Profesores y Asistentes.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleRestaurar}
            className="px-4 py-2.5 rounded-xl text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            Restaurar base
          </button>
          <button
            onClick={() => abrirModal()}
            className="flex items-center gap-2 bg-buap-azul-oscuro text-white px-6 py-3 rounded-xl font-bold hover:bg-buap-azul-claro transition-all shadow-md"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Nuevo Prompt
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por título, categoría o contenido..."
          className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:outline-none"
        />

        <select
          value={filtroArea}
          onChange={(e) => setFiltroArea(e.target.value)}
          className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:outline-none"
        >
          <option value="todas">Todas las áreas</option>
          <option value="profesores">Profesores</option>
          <option value="asistentes">Asistentes / Secretaría</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {filtradas.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            No se encontraron plantillas con esos filtros.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4">Título</th>
                  <th className="px-6 py-4">Área</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtradas.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-800 text-sm">{p.titulo}</p>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">{p.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          p.area === 'asistentes'
                            ? 'bg-purple-50 text-purple-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {p.area === 'asistentes' ? 'Asistentes' : 'Profesores'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{p.categoria}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setPreview(p)}
                          className="p-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                          title="Visualizar"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => abrirModal(p)}
                          className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                          title="Editar"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleEliminar(p.id)}
                          className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
                          title="Eliminar"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {preview && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl p-6">
            <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-3">
              <div>
                <span className="text-xs uppercase font-bold text-buap-azul-claro">{preview.categoria}</span>
                <h3 className="text-xl font-bold text-buap-azul-oscuro">{preview.titulo}</h3>
              </div>
              <button
                onClick={() => setPreview(null)}
                className="text-gray-400 hover:text-red-500 p-2 rounded-full bg-gray-50"
              >
                ✕
              </button>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {preview.texto}
            </div>
          </div>
        </div>
      )}

      {modalAbierto && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-buap-azul-oscuro">
                {editando ? 'Editar Prompt' : 'Nuevo Prompt'}
              </h2>
              <button
                onClick={() => setModalAbierto(false)}
                className="text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 p-2 rounded-full transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Área *</label>
                  <select
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:outline-none"
                  >
                    <option value="profesores">Profesores</option>
                    <option value="asistentes">Asistentes / Secretaría</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Categoría *</label>
                  <input
                    type="text"
                    list="categorias-existentes"
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    required
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:outline-none"
                    placeholder="Ej. Rúbricas, Tablas comparativas..."
                  />
                  <datalist id="categorias-existentes">
                    {categorias.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Título *</label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    required
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:outline-none"
                    placeholder="Ej. Rúbrica analítica para evaluación de proyectos"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Texto del Prompt * (usa [VARIABLE] para campos editables)
                  </label>
                  <textarea
                    value={formData.texto}
                    onChange={(e) => setFormData({ ...formData, texto: e.target.value })}
                    rows="10"
                    required
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-mono focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:outline-none"
                    placeholder="Actúa como [ROL] y diseña..."
                  />
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="px-6 py-2.5 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl font-bold text-white bg-buap-azul-oscuro hover:bg-buap-azul-claro transition shadow-md"
                >
                  {editando ? 'Guardar cambios' : 'Crear prompt'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}