// Interfaces para la API
export interface Category {
  id: number;
  name: string;
  descripcion: string;
}

export interface CategoriesResponse {
  Categories: Category[];
}

export interface Product {
  id: number;
  id_category: number;
  name: string;
  picture_ur: string;
}

export interface ProductsResponse {
  Products: Product[];
}

// Tipos para navegación
export type RootStackParamList = {
  Categories: undefined;
  Products: { category: Category };
};
