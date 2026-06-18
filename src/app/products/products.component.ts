import { Component, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NativeScriptCommonModule,
  RouterExtensions,
} from '@nativescript/angular';
import {
  ObservableArray,
  action,
  EventData,
  View,
  ItemEventData,
} from '@nativescript/core';
import {
  Toasty,
  ToastDuration,
  ToastPosition,
} from '@triniwiz/nativescript-toasty';

import { Product, CATEGORIES } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { SearchTermValidatorDirective } from '../directives/search-validator.directive';

@Component({
  selector: 'Products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports: [
    NativeScriptCommonModule,
    FormsModule,
    SearchTermValidatorDirective,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProductsComponent {
  /** Catálogo completo (fuente de la verdad para filtrar). */
  private allProducts: Product[] = [];

  /** Lista observable que alimenta el <ListView>. Se actualiza sola. */
  items = new ObservableArray<Product>([]);

  /** Término de búsqueda enlazado con two-way binding [(ngModel)]. */
  searchTerm = '';

  /** Cantidad de favoritos, como signal (reactivo bajo zoneless). */
  favoritesCount = signal(0);

  constructor(
    private productService: ProductService,
    private router: RouterExtensions,
  ) {
    this.reload();
  }

  /** Recarga el catálogo desde el servicio y aplica el filtro actual. */
  private reload(): void {
    this.allProducts = this.productService.getAll();
    this.applyFilter();
    this.recountFavorites();
  }

  /** Filtra el catálogo por el término de búsqueda y refresca la lista. */
  private applyFilter(): void {
    const term = this.searchTerm.trim().toLowerCase();
    const filtered = term
      ? this.allProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term),
        )
      : this.allProducts;

    // Reemplaza el contenido de la ObservableArray (la ListView se redibuja).
    this.items.splice(0, this.items.length, ...filtered);
  }

  private recountFavorites(): void {
    this.favoritesCount.set(this.allProducts.filter((p) => p.favorite).length);
  }

  /** Se dispara en cada cambio del campo de búsqueda (two-way binding). */
  onSearchChange(): void {
    this.applyFilter();
  }

  /** Limpia la búsqueda. */
  clearSearch(): void {
    this.searchTerm = '';
    this.applyFilter();
  }

  /** ----- Navegación a la vista de detalle con RouterExtensions ----- */
  onItemTap(args: ItemEventData): void {
    const product = this.items.getItem(args.index);
    this.router.navigate(['/product', product.id], {
      transition: { name: 'slide', duration: 250 },
    });
  }

  /** ----- Pull to refresh: agrega productos nuevos aleatorios ----- */
  onPullRefresh(args: EventData): void {
    const pullRefresh = args.object as any;

    // Simula latencia de red.
    setTimeout(() => {
      const nuevos = this.productService.generateRandom(2);
      this.reload();
      pullRefresh.refreshing = false;

      this.showToast(
        `Se agregaron ${nuevos.length} productos nuevos 🎉`,
      );
    }, 900);
  }

  /** ----- Diálogo "action" para cambiar la categoría del producto ----- */
  async changeCategory(product: Product): Promise<void> {
    const choice = await action({
      title: `Categoría de "${product.name}"`,
      message: 'Selecciona una categoría',
      cancelButtonText: 'Cancelar',
      actions: CATEGORIES,
    });

    if (choice && choice !== 'Cancelar' && choice !== product.category) {
      // Modifica el atributo del objeto subyacente.
      this.productService.updateCategory(product.id, choice);
      this.reload();
      this.showToast(`Categoría actualizada a "${choice}"`);
    }
  }

  /** ----- Gesto: doble tap sobre el avatar para marcar favorito ----- */
  onAvatarDoubleTap(args: EventData, product: Product): void {
    const isFav = this.productService.toggleFavorite(product.id);
    this.reload();

    // Animación de color + escala en el ícono al marcar favorito.
    const view = args.object as View;
    view
      .animate({ scale: { x: 1.4, y: 1.4 }, duration: 150 })
      .then(() => view.animate({ scale: { x: 1, y: 1 }, duration: 150 }));

    this.showToast(
      isFav ? `❤️ "${product.name}" agregado a favoritos` : `💔 Quitado de favoritos`,
    );
  }

  /** ----- Animación: gira el ícono de refrescar y recarga ----- */
  manualRefresh(args: EventData): void {
    const icon = args.object as View;
    icon.rotate = 0;
    icon.animate({ rotate: 360, duration: 700 }).then(() => {
      icon.rotate = 0;
    });

    const nuevos = this.productService.generateRandom(1);
    this.reload();
    this.showToast(`Lista actualizada (+${nuevos.length})`);
  }

  private showToast(message: string): void {
    new Toasty({
      text: message,
      duration: ToastDuration.SHORT,
      position: ToastPosition.BOTTOM,
    }).show();
  }
}
