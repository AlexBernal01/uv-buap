import { useState, useEffect } from 'react';

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null);
  
  const [formData, setFormData] = useState({ 
    nombre: '', 
    descripcion: '', 
    categoria: '',
    etiquetas: [],
    imagen_url: '',
    url: '',
    pais: 'México',
    telefono: '',
    correo: ''
  });

  const [inputEtiqueta, setInputEtiqueta] = useState('');
  const [cargando, setCargando] = useState(false);
  const [subiendoImagen, setSubiendoImagen] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('uvie_token');

  useEffect(() => {
    fetchProductos();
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
    if (!window.confirm('¿Estás seguro de eliminar esta institución?')) return;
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
        url: producto.url || producto.link_producto || '',
        pais: producto.pais || 'México',
        telefono: producto.telefono || '',
        correo: producto.correo || ''
      });
    } else {
      setEditando(null);
      setFormData({ 
        nombre: '', 
        descripcion: '', 
        categoria: '',
        etiquetas: [],
        imagen_url: '',
        url: '',
        pais: 'México',
        telefono: '',
        correo: ''
      });
    }
    setInputEtiqueta('');
    setModalAbierto(true);
  };

  const handleSubirImagen = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSubiendoImagen(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 500;
        const MAX_HEIGHT = 500;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.85);
        
        setFormData(prev => ({ ...prev, imagen_url: compressedBase64 }));
        setSubiendoImagen(false);
      };
      img.onerror = () => {
        alert("Error al procesar la imagen");
        setSubiendoImagen(false);
      };
      img.src = event.target.result;
    };
    reader.onerror = () => {
      alert("Error al leer el archivo");
      setSubiendoImagen(false);
    };
    reader.readAsDataURL(file);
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
    const urlEndpoint = editando ? `${API_URL}/productos/${editando}` : `${API_URL}/productos`;
    const method = editando ? 'PUT' : 'POST';

    const payload = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      categoria: formData.categoria,
      etiqueta: formData.etiquetas.join(', '),
      imagen_url: formData.imagen_url,
      url: formData.url,
      pais: formData.pais,
      telefono: formData.telefono,
      correo: formData.correo
    };

    try {
      const res = await fetch(urlEndpoint, {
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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-buap-azul-oscuro">Gestión de Productos</h1>
          <p className="text-gray-500 mt-2">Administra las instituciones aliadas y sus enlaces.</p>
        </div>
        <button 
          onClick={() => abrirModal()} 
          className="flex items-center gap-2 bg-buap-azul-oscuro text-white px-6 py-3 rounded-xl font-bold hover:bg-buap-azul-claro transition-all shadow-md hover:shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Nueva Institución
        </button>
      </div>

      {productos.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center text-gray-400">
          No hay instituciones registradas aún. ¡Crea la primera!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map((producto) => {
            const listaEtiquetas = producto.etiqueta ? producto.etiqueta.split(',').map(e => e.trim()).filter(Boolean) : [];
            const urlFinal = producto.url || producto.link_producto;

            return (
              <div key={producto.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group">
                <div className="relative h-40 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
                  {producto.imagen_url ? (
                    <img src={producto.imagen_url} alt={producto.nombre} className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">Sin logo</div>
                  )}
                  {producto.categoria && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-buap-azul-oscuro text-xs font-bold px-3 py-1 rounded-full shadow-sm capitalize">
                      {producto.categoria}
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-gray-800 line-clamp-2 leading-tight mb-2">{producto.nombre}</h3>
                  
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
                    <a 
                      href={urlFinal || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs font-semibold text-buap-azul-claro bg-buap-azul-claro/10 px-2 py-1 rounded hover:underline truncate max-w-[60%]"
                      title={urlFinal}
                    >
                      {urlFinal ? 'Ver sitio ↗' : 'Sin URL'}
                    </a>
                    
                    <div className="flex gap-2">
                      <button onClick={() => abrirModal(producto)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors" title="Editar">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                      </button>
                      <button onClick={() => handleEliminar(producto.id)} className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors" title="Eliminar">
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

      {modalAbierto && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col animate-fadeIn">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-buap-azul-oscuro">
                {editando ? 'Editar Institución' : 'Nueva Institución'}
              </h2>
              <button onClick={() => setModalAbierto(false)} className="text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 p-2 rounded-full transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nombre de la Institución *</label>
                  <input 
                    type="text" 
                    value={formData.nombre} 
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})} 
                    required 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="Ej. Cámara Nacional de Comercio"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Descripción</label>
                  <textarea 
                    value={formData.descripcion} 
                    onChange={(e) => setFormData({...formData, descripcion: e.target.value})} 
                    rows="3" 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all"
                    placeholder="Breve descripción de la institución..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Categoría</label>
                  <input 
                    type="text" 
                    value={formData.categoria} 
                    onChange={(e) => setFormData({...formData, categoria: e.target.value})} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="Ej. Comercio"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Etiquetas (Enter o coma)</label>
                  <div className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl focus-within:bg-white focus-within:ring-2 focus-within:ring-buap-azul-claro transition-all flex flex-wrap gap-2 min-h-[48px]">
                    {formData.etiquetas.map((et, i) => (
                      <span key={i} className="flex items-center gap-1 bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {et}
                        <button type="button" onClick={() => eliminarEtiqueta(et)} className="text-gray-500 hover:text-red-500 font-bold">×</button>
                      </span>
                    ))}
                    <input 
                      type="text" 
                      value={inputEtiqueta}
                      onChange={(e) => setInputEtiqueta(e.target.value)}
                      onKeyDown={agregarEtiqueta}
                      className="flex-1 outline-none bg-transparent min-w-[120px] text-sm"
                      placeholder={formData.etiquetas.length === 0 ? "Ej. Aliado..." : ""}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">URL del sitio (destino del clic) *</label>
                  <input 
                    type="url" 
                    value={formData.url} 
                    onChange={(e) => setFormData({...formData, url: e.target.value})} 
                    required
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="https://www.institucion.org"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Logo o Imagen</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      value={formData.imagen_url} 
                      onChange={(e) => setFormData({...formData, imagen_url: e.target.value})} 
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                      placeholder="Pega una URL o sube un archivo abajo"
                    />
                    
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 border border-gray-200">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                        {subiendoImagen ? 'Optimizando...' : 'Subir desde mi PC'}
                        <input type="file" accept="image/*" onChange={handleSubirImagen} className="hidden" disabled={subiendoImagen} />
                      </label>
                    </div>
                  </div>

                  {formData.imagen_url && (
                    <div className="mt-3 h-32 w-full bg-gray-100 rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center">
                      <img src={formData.imagen_url} alt="Previsualización" className="max-h-full max-w-full object-contain p-2" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">País</label>
                  <input 
                    type="text" 
                    value={formData.pais} 
                    onChange={(e) => setFormData({...formData, pais: e.target.value})} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Teléfono</label>
                  <input 
                    type="text" 
                    value={formData.telefono} 
                    onChange={(e) => setFormData({...formData, telefono: e.target.value})} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="+52 222 ..."
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Correo de contacto</label>
                  <input 
                    type="email" 
                    value={formData.correo} 
                    onChange={(e) => setFormData({...formData, correo: e.target.value})} 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-buap-azul-claro focus:border-transparent transition-all" 
                    placeholder="contacto@..."
                  />
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end gap-3">
                <button type="button" onClick={() => setModalAbierto(false)} className="px-6 py-2.5 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">
                  Cancelar
                </button>
                <button type="submit" disabled={cargando || subiendoImagen} className="px-6 py-2.5 rounded-xl font-bold text-white bg-buap-azul-oscuro hover:bg-buap-azul-claro transition-colors shadow-md disabled:opacity-70 flex items-center gap-2">
                  {cargando ? 'Guardando...' : 'Guardar Institución'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}