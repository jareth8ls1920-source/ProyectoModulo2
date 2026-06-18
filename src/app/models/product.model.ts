/**
 * Modelo de dominio de la app: un producto del catálogo.
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  rating: number; // 0 - 5
  stock: number;
  emoji: string; // "ícono" simple del producto
  color: string; // color del avatar
  favorite: boolean;
}

/** Categorías disponibles para el diálogo de tipo "action". */
export const CATEGORIES: string[] = [
  'Electrónica',
  'Hogar',
  'Ropa',
  'Deportes',
  'Libros',
  'Juguetes',
];
