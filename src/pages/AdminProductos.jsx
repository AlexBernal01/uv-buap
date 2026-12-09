import { useState, useEffect } from 'react';

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [cursosDisponibles, setCursosDisponibles] = useState([]); 
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  
  const [formData, setFormData] = useState({ 
    nombre: '', 
    descripcion: '', 
    categoria: '',
    etiquetas: [],
    imagen_url: '',
    cursos_incluidos: [] 
  });

  const [inputEtiqueta, setInputEtiqueta] = useState('');
  const [cargando, setCargando] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('uvie_token');

  useEffect(() => {
    const fetchDatos = async () => {
      try {
        const resProd = await fetch(`${API_URL}/productos`);
        const dataProd = await resProd.json();
        setProductos(dataProd);

        const resCursos = await fetch(`${API_URL}/cursos`);
        const dataCursos = await resCursos.json();
        setCursosDisponibles(dataCursos);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      }
    };
    fetchDatos();
  }, [API_URL]);

  const fetchProductos = async () => {
    try {
      const res = await fetch(`${API_URL}/productos`);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      await fetch(`${API_URL}/productos/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchProductos();
    } catch (error) {
      alert('Error al eliminar');
    }
  };

  const abrirModal = (producto = null) => {
    if (producto) {
      setEditando(producto.id);
      
      let cursosParseados = [];
      try {
        cursosParseados = typeof producto.cursos_incluidos === 'string' 
          ? JSON.parse(producto.cursos_incluidos) 
          : (producto.cursos_incluidos || []);
      } catch (e) { cursosParseados = []; }

      let etiquetasParseadas = [];
      try {
        if (producto.etiqueta) {
          etiquetasParseadas = typeof producto.etiqueta === 'string' 
            ? producto.etiqueta.split(',').map(e => e.trim()).filter(Boolean)
            : producto.etiqueta;
        }
      } catch (e) { etiquetasParseadas = []; }

      setFormData({
        nombre: producto.nombre || '',
        descripcion: producto.descripcion || '',
        categoria: producto.categoria || '',
        etiquetas: etiquetasParseadas,
        imagen_url: producto.imagen_url || '',
        cursos_incluidos: cursosParseados
      });
    } else {
      setEditando(null);
      setFormData({ 
        nombre: '', 
        descripcion: '', 
        categoria: '',
        etiquetas: [],
        imagen_url: '',
        cursos_incluidos: []
      });
    }
    setInputEtiqueta('');
    setModalAbierto(true);
  };

  const toggleCurso = (cursoId) => {
    const yaSeleccionado = formData.cursos_incluidos.includes(cursoId);
    if (yaSeleccionado) {
      setFormData({
        ...formData,
        cursos_incluidos: formData.cursos_incluidos.filter(id => id !== cursoId)
      });
    } else {
      setFormData({
        ...formData,
        cursos_incluidos: [...formData.cursos_incluidos, cursoId]
      });
    }
  };

  const agregarEtiqueta = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const nueva = inputEtiqueta.trim();
      if (nueva && !formData.etiquetas.includes(nueva)) {
        setFormData({ ...formData, etiquetas: [...formData.etiquetas, nueva] });
      }
      setInputEtiqueta('');
    }
  };

  const eliminarEtiqueta = (etiquetaAEliminar) => {
    setFormData({
      ...formData,
      etiquetas: formData.etiquetas.filter(et => et !== etiquetaAEliminar)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    const url = editando ? `${API_URL}/productos/${editando}` : `${API_URL}/productos`;
    const method = editando ? 'PUT' : 'POST';

    const payload = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      categoria: formData.categoria,
      etiqueta: formData.etiquetas.join(', '),
      imagen_url: formData.imagen_url,
      cursos_incluidos: formData.cursos_incluidos
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setModalAbierto(false);
        fetchProductos();
      } else {
        const errorData = await res.json();
        alert(`Error al guardar: ${errorData.error || errorData.errores?.[0]?.msg || 'Verifica los datos'}`);
      }
    } catch (error) {
      alert('Error de conexión');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-buap-azul-oscuro">Gestión de Productos</h1>
          <p className="text-gray-500 mt-2">Agrupa cursos en productos de conocimiento.</p>
        </div>
        <button 
          onClick={() => abrirModal()} 
          className="flex items-center gap-2 bg-buap-azul-oscuro text-white px-6 py-3 rounded-xl font-bold hover:bg-buap-azul-claro transition-all shadow-md hover:shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Nuevo Producto
        </button>
      </div>

      {/* Grid de Tarjetas (Igual que Cursos) */}
      {productos.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center text-gray-400">
          No hay productos registrados aún. ¡Crea el primero!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map((producto) => {
            let numCursos = 0;
            try {
              const cursos = typeof producto.cursos_incluidos === 'string' 
                ? JSON.parse(producto.cursos_incluidos) 
                : producto.cursos_incluidos;
              numCursos = cursos?.length || 0;
            } catch (e) {}

            // Parsear etiquetas para mostrarlas
            const listaEtiquetas = producto.etiqueta ? producto.etiqueta.split(',').map(e => e.trim()) : [];

            return (
              <div key={producto.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group">
                
                {/* Imagen de portada */}
                <div className="relative h-40 w-full overflow-hidden bg-gray-100">
                  {producto.imagen_url ? (
                    <img src={producto.imagen_url} alt={producto.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">Sin imagen</div>
                  )}
                  {producto.categoria && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-buap-azul-oscuro text-xs font-bold px-3 py-1 rounded-full shadow-sm capitalize">
                      {producto.categoria}
                    </span>
                  )}
                </div>

                {/* Contenido */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-gray-800 line-clamp-2 leading-tight mb-2">{producto.nombre}</h3>
                  
                  {/* Etiquetas */}
                  {listaEtiquetas.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {listaEtiquetas.map((et, i) => (
                        <span key={i} className="bg-gray-100 text-gray-500 text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                          {et}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">{producto.descripcion || 'Sin descripción'}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span className="text-xs font-semibold text-buap-azul-claro bg-buap-azul-claro/10 px-2 py-1 rounded">
                      📚 {numCursos} {numCursos === 1 ? 'curso' : 'cursos'}
                    </span>
                    
                    {/* Botones de acción */}
                    <div className="flex gap-2">
                      <button 
                        onClick={() => abrirModal(producto)} 
                        className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                      </button>
                      <button 
                        onClick={() => handleEliminar(producto.id)} 
                        className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL PARA CREAR/EDITAR */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col animate-fadeIn">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-buap-azul-oscuro">
                {editando ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button 
                onClick={() => setModalAbierto(false)} 
                className="text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 p-2 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nombre del Producto *</label>
                  <input 
                    type="text" 
                    value={formData.nombre} 
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})} 
                    required 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="Ej. Paquete de Innovación"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Descripción</label>
                  <textarea 
                    value={formData.descripcion} 
                    onChange={(e) => setFormData({...formData, descripcion: e.target.value})} 
                    rows="3" 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all"
                    placeholder="Describe de qué trata este producto..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Categoría</label>
                  <input 
                    type="text" 
                    value={formData.categoria} 
                    onChange={(e) => setFormData({...formData, categoria: e.target.value})} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="Ej. Administración"
                  />
                </div>

                {/* ETIQUETAS TIPO REDES SOCIALES */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Etiquetas (Presiona Enter)</label>
                  <div className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl focus-within:bg-white focus-within:ring-2 focus-within:ring-buap-azul-claro transition-all flex flex-wrap gap-2 min-h-[48px]">
                    {formData.etiquetas.map((et, i) => (
                      <span key={i} className="flex items-center gap-1 bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {et}
                        <button type="button" onClick={() => eliminarEtiqueta(et)} className="text-gray-500 hover:text-red-500 font-bold">
                          ×
                        </button>
                      </span>
                    ))}
                    <input 
                      type="text" 
                      value={inputEtiqueta}
                      onChange={(e) => setInputEtiqueta(e.target.value)}
                      onKeyDown={agregarEtiqueta}
                      className="flex-1 outline-none bg-transparent min-w-[120px] text-sm"
                      placeholder={formData.etiquetas.length === 0 ? "Ej. Nuevo..." : ""}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">URL de la Imagen</label>
                  <input 
                    type="url" 
                    value={formData.imagen_url} 
                    onChange={(e) => setFormData({...formData, imagen_url: e.target.value})} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="https://..."
                  />
                  {formData.imagen_url && (
                    <div className="mt-3 h-32 w-full md:w-1/2 bg-gray-100 rounded-lg overflow-hidden border">
                      <img src={formData.imagen_url} alt="Previsualización" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* SELECCIÓN DE CURSOS CON IMAGEN (ESTILO FICHA REDUCIDA) */}
              <div className="border-t border-gray-200 pt-5 mt-5">
                <label className="block text-lg font-bold text-buap-azul-oscuro mb-1">
                  Cursos que integran este Producto
                </label>
                <p className="text-sm text-gray-500 mb-4">Selecciona qué cursos verá el usuario al entrar aquí.</p>
                
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 max-h-72 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cursosDisponibles.map((curso) => {
                    const estaSeleccionado = formData.cursos_incluidos.includes(curso.id);
                    return (
                      <label 
                        key={curso.id} 
                        className={`flex items-center gap-3 p-2 rounded-lg border transition cursor-pointer ${
                          estaSeleccionado ? 'bg-blue-50 border-buap-azul-claro' : 'bg-white border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <input 
                          type="checkbox" 
                          checked={estaSeleccionado}
                          onChange={() => toggleCurso(curso.id)}
                          className="w-4 h-4 text-buap-azul-oscuro rounded focus:ring-buap-azul-claro ml-1 shrink-0"
                        />
                        {/* Miniatura de la imagen del curso */}
                        <div className="w-12 h-12 rounded overflow-hidden bg-gray-200 shrink-0">
                          {curso.imagen_url ? (
                             <img src={curso.imagen_url} alt={curso.titulo} className="w-full h-full object-cover" />
                          ) : (
                             <div className="w-full h-full flex items-center justify-center text-[8px] text-gray-400">N/A</div>
                          )}
                        </div>
                        <div className="overflow-hidden">
                          <span className="text-sm font-bold text-gray-800 block leading-tight truncate">{curso.titulo}</span>
                          <span className="text-xs text-gray-500">{curso.duracion || 'N/A'}</span>
                        </div>
                      </label>
                    );
                  })}
                  {cursosDisponibles.length === 0 && (
                    <p className="text-sm text-gray-500 col-span-2 py-4 text-center">No hay cursos registrados.</p>
                  )}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setModalAbierto(false)} 
                  className="px-6 py-2.5 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  disabled={cargando} 
                  className="px-6 py-2.5 rounded-xl font-bold text-white bg-buap-azul-oscuro hover:bg-buap-azul-claro transition-colors shadow-md disabled:opacity-70 flex items-center gap-2"
                >
                  {cargando ? 'Guardando...' : 'Guardar Producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}