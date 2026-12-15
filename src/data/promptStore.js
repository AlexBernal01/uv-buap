import { plantillasBase } from './plantillas';

const STORAGE_KEY = 'uvie_prompts_custom';

export function obtenerPlantillas() {
  try {
    const guardadas = localStorage.getItem(STORAGE_KEY);
    if (!guardadas) return plantillasBase;
    const parseadas = JSON.parse(guardadas);
    if (!Array.isArray(parseadas) || parseadas.length === 0) return plantillasBase;
    return parseadas;
  } catch {
    return plantillasBase;
  }
}

export function guardarPlantillas(lista) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  } catch (err) {
    console.error('No se pudieron guardar las plantillas:', err);
  }
}

export function restaurarPlantillasBase() {
  localStorage.removeItem(STORAGE_KEY);
  return plantillasBase;
}