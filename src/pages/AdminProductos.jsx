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
    etiqueta: '',
    cursos_incluidos: [] 
  });
  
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

      setFormData({
        nombre: producto.nombre || '',
        descripcion: producto.descripcion || '',
        categoria: producto.categoria || '',
        etiqueta: producto.etiqueta || '',
        cursos_incluidos: cursosParseados
      });
    } else {
      setEditando(null);
      setFormData({ 
        nombre: '', 
        descripcion: '', 
        categoria: '',
        etiqueta: '',
        cursos_incluidos: []
      });
    }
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    const url = editando ? `${API_URL}/productos/${editando}` : `${API_URL}/productos`;
    const method = editando ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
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
    <div className="p-8 lg:p-12 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-buap-azul-oscuro">Gestión de Productos</h1>
          <p className="text-gray-500 mt-2">Agrupa cursos en productos de conocimiento.</p>
        </div>
        <button onClick={() => abrirModal()} className="bg-buap-azul-oscuro text-white px-6 py-3 rounded-xl font-bold hover:bg-buap-azul-claro transition">
          + Nuevo Producto
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
              <th className="p-4 font-bold">Nombre del Producto</th>
              <th className="p-4 font-bold">Categoría</th>
              <th className="p-4 font-bold">Cursos Incluidos</th>
              <th className="p-4 font-bold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => {
              let numCursos = 0;
              try {
                const cursos = typeof producto.cursos_incluidos === 'string' 
                  ? JSON.parse(producto.cursos_incluidos) 
                  : producto.cursos_incluidos;
                numCursos = cursos?.length || 0;
              } catch (e) {}

              return (
                <tr key={producto.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-800">{producto.nombre}</td>
                  <td className="p-4 text-gray-600">{producto.categoria || 'General'}</td>
                  <td className="p-4 text-gray-600">
                    <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded">
                      {numCursos} cursos
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <button onClick={() => abrirModal(producto)} className="text-blue-600 hover:underline font-semibold">Editar</button>
                    <button onClick={() => handleEliminar(producto.id)} className="text-red-600 hover:underline font-semibold">Eliminar</button>
                  </td>
                </tr>
              );
            })}
            {productos.length === 0 && (
              <tr><td colSpan="4" className="text-center p-8 text-gray-400">No hay productos registrados.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {modalAbierto && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-buap-azul-oscuro">
                {editando ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button onClick={() => setModalAbierto(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-bold mb-1">Nombre del Producto *</label>
                  <input 
                    type="text" 
                    value={formData.nombre} 
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})} 
                    required 
                    className="w-full p-3 border rounded-lg focus:outline-none focus:border-buap-azul-claro" 
                    placeholder="Ej. Paquete de Innovación"
                  />
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-bold mb-1">Descripción</label>
                  <textarea 
                    value={formData.descripcion} 
                    onChange={(e) => setFormData({...formData, descripcion: e.target.value})} 
                    rows="3" 
                    className="w-full p-3 border rounded-lg focus:outline-none focus:border-buap-azul-claro"
                    placeholder="Describe de qué trata este producto..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1">Categoría</label>
                  <input 
                    type="text" 
                    value={formData.categoria} 
                    onChange={(e) => setFormData({...formData, categoria: e.target.value})} 
                    className="w-full p-3 border rounded-lg focus:outline-none focus:border-buap-azul-claro" 
                    placeholder="Ej. Administración"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1">Etiqueta (Opcional)</label>
                  <input 
                    type="text" 
                    value={formData.etiqueta} 
                    onChange={(e) => setFormData({...formData, etiqueta: e.target.value})} 
                    className="w-full p-3 border rounded-lg focus:outline-none focus:border-buap-azul-claro" 
                    placeholder="Ej. Nuevo, Recomendado"
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mt-4">
                <label className="block text-lg font-bold text-buap-azul-oscuro mb-1">
                  Cursos que integran este Producto
                </label>
                <p className="text-sm text-gray-500 mb-3">Selecciona qué cursos verá el usuario al entrar aquí.</p>
                
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 max-h-60 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-2">
                  {cursosDisponibles.map((curso) => (
                    <label key={curso.id} className="flex items-start gap-2 p-2 hover:bg-white rounded transition cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={formData.cursos_incluidos.includes(curso.id)}
                        onChange={() => toggleCurso(curso.id)}
                        className="mt-1 w-4 h-4 text-buap-azul-oscuro rounded focus:ring-buap-azul-claro"
                      />
                      <div>
                        <span className="text-sm font-medium text-gray-800 block leading-tight">{curso.titulo}</span>
                        <span className="text-xs text-gray-500">{curso.carrera}</span>
                      </div>
                    </label>
                  ))}
                  {cursosDisponibles.length === 0 && (
                    <p className="text-sm text-gray-500 col-span-2 py-4 text-center">No hay cursos registrados en el sistema.</p>
                  )}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-gray-200">
                <button type="button" onClick={() => setModalAbierto(false)} className="px-6 py-2 rounded-lg font-bold text-gray-600 hover:bg-gray-100">Cancelar</button>
                <button type="submit" disabled={cargando} className="px-6 py-2 rounded-lg font-bold text-white bg-buap-azul-oscuro hover:bg-buap-azul-claro disabled:opacity-50">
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