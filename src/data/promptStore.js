import { plantillasBase } from './plantillas';

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerPlantillas() {
  try {
    const res = await fetch(`${API_URL}/prompts`);
    if (!res.ok) throw new Error('Error al cargar prompts');
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return plantillasBase;
    return data;
  } catch {
    return plantillasBase;
  }
}

export async function crearPrompt(prompt) {
  const token = localStorage.getItem('uvie_token');
  const res = await fetch(`${API_URL}/prompts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(prompt)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'No se pudo crear el prompt');
  }
  return res.json();
}

export async function actualizarPrompt(id, prompt) {
  const token = localStorage.getItem('uvie_token');
  const res = await fetch(`${API_URL}/prompts/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(prompt)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'No se pudo actualizar el prompt');
  }
  return res.json();
}

export async function eliminarPrompt(id) {
  const token = localStorage.getItem('uvie_token');
  const res = await fetch(`${API_URL}/prompts/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'No se pudo eliminar el prompt');
  }
  return res.json();
}