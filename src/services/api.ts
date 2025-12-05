import { CategoriesResponse, ProductsResponse } from '../types';
import { dummyCategories, dummyProducts } from '../data/dummyData';
import { API_BASE_URL, API_TIMEOUT } from './config';

/**
 * Helper genérico para hacer llamadas a la API con fallback a datos dummy
 * @template T - Tipo de respuesta esperada
 * @param endpoint - Endpoint de la API
 * @param fallbackData - Datos dummy a retornar si falla la llamada
 * @returns Promise con los datos de la API o fallback
 */
async function fetchWithFallback<T>(
  endpoint: string,
  fallbackData: T
): Promise<T> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: T = await response.json();
    return data;
  } catch (error) {
    console.warn(`API call failed for ${endpoint}, using fallback data:`, error);
    return fallbackData;
  }
}

/**
 * Obtiene todas las categorías
 * @returns Promise con las categorías
 */
export async function getCategories(): Promise<CategoriesResponse> {
  return fetchWithFallback<CategoriesResponse>(
    '/categories',
    dummyCategories
  );
}

/**
 * Obtiene los productos de una categoría específica
 * @param categoryId - ID de la categoría
 * @returns Promise con los productos
 */
export async function getProductsByCategory(
  categoryId: number
): Promise<ProductsResponse> {
  const fallbackData = dummyProducts[categoryId] || { Products: [] };
  return fetchWithFallback<ProductsResponse>(
    `/products/${categoryId}`,
    fallbackData
  );
}
