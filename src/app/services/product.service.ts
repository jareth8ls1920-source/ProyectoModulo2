import { Injectable } from '@angular/core';
import { Product, CATEGORIES } from '../models/product.model';

/**
 * Servicio de datos en memoria. Simula un "backend": entrega el catálogo
 * inicial, busca por id y genera productos nuevos aleatorios (usado por el
 * pull-to-refresh).
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    this.make(1, 'Audífonos Bluetooth', 49.9, 'Electrónica', '🎧', '#6C5CE7', 4.5, 23,
      'Audífonos inalámbricos con cancelación de ruido y 30 h de batería.'),
    this.make(2, 'Cafetera Express', 89.0, 'Hogar', '☕', '#E17055', 4.2, 12,
      'Prepara espresso y capuchino con presión de 15 bares.'),
    this.make(3, 'Zapatillas Running', 64.5, 'Deportes', '👟', '#00B894', 4.7, 40,
      'Ligeras y transpirables, ideales para correr en asfalto.'),
    this.make(4, 'Lámpara LED Escritorio', 22.0, 'Hogar', '💡', '#FDCB6E', 4.0, 8,
      'Luz regulable en 3 tonos con puerto USB de carga.'),
    this.make(5, 'Mochila Antirrobo', 38.9, 'Ropa', '🎒', '#0984E3', 4.4, 31,
      'Compartimento para laptop de 15" y salida USB oculta.'),
    this.make(6, 'Set de Bloques', 27.5, 'Juguetes', '🧱', '#D63031', 4.8, 55,
      'Bloques de construcción compatibles, 250 piezas de colores.'),
    this.make(7, 'Novela de Misterio', 14.9, 'Libros', '📚', '#636E72', 4.1, 17,
      'Best seller del año, edición de tapa blanda.'),
    this.make(8, 'Teclado Mecánico', 72.0, 'Electrónica', '⌨️', '#2D3436', 4.6, 14,
      'Switches rojos, retroiluminación RGB y reposamuñecas.'),
  ];

  private nextId = 9;

  private readonly emojis = ['🎮', '📱', '⌚', '🧸', '🍳', '🏀', '📖', '🔋', '🪑', '🧴'];
  private readonly names = [
    'Producto Sorpresa', 'Gadget Pro', 'Edición Limitada', 'Oferta Flash',
    'Modelo 2026', 'Pack Familiar', 'Kit de Inicio', 'Accesorio Premium',
  ];
  private readonly colors = ['#6C5CE7', '#00B894', '#E17055', '#0984E3', '#FDCB6E', '#D63031'];

  /** Devuelve una copia del catálogo completo. */
  getAll(): Product[] {
    return this.products.map((p) => ({ ...p }));
  }

  /** Busca un producto por id (para la vista de detalle). */
  getById(id: number): Product | undefined {
    const found = this.products.find((p) => p.id === id);
    return found ? { ...found } : undefined;
  }

  /** Cambia la categoría de un producto (usado por el diálogo "action"). */
  updateCategory(id: number, category: string): void {
    const p = this.products.find((x) => x.id === id);
    if (p) {
      p.category = category;
    }
  }

  /** Alterna el estado de favorito (usado por el gesto long-press). */
  toggleFavorite(id: number): boolean {
    const p = this.products.find((x) => x.id === id);
    if (p) {
      p.favorite = !p.favorite;
      return p.favorite;
    }
    return false;
  }

  /**
   * Genera "n" productos nuevos aleatorios y los inserta al inicio del
   * catálogo. Simula traer datos frescos de un servicio.
   */
  generateRandom(n = 2): Product[] {
    const created: Product[] = [];
    for (let i = 0; i < n; i++) {
      const id = this.nextId++;
      const product = this.make(
        id,
        `${this.rand(this.names)} #${id}`,
        Math.round((Math.random() * 90 + 9.9) * 100) / 100,
        this.rand(CATEGORIES),
        this.rand(this.emojis),
        this.rand(this.colors),
        Math.round((Math.random() * 2 + 3) * 10) / 10,
        Math.floor(Math.random() * 60) + 1,
        'Producto generado automáticamente al actualizar la lista.',
      );
      this.products.unshift(product);
      created.push({ ...product });
    }
    return created;
  }

  private rand<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  private make(
    id: number,
    name: string,
    price: number,
    category: string,
    emoji: string,
    color: string,
    rating: number,
    stock: number,
    description: string,
  ): Product {
    return { id, name, price, category, description, rating, stock, emoji, color, favorite: false };
  }
}
