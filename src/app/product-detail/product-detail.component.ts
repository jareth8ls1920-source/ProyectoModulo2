import { Component, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  NativeScriptCommonModule,
  RouterExtensions,
} from '@nativescript/angular';
import { action, EventData, View } from '@nativescript/core';
import {
  Toasty,
  ToastDuration,
  ToastPosition,
} from '@triniwiz/nativescript-toasty';

import { Product, CATEGORIES } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'ProductDetail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css'],
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProductDetailComponent {
  /** Producto mostrado, como signal (reactivo bajo zoneless). */
  product = signal<Product | undefined>(undefined);

  constructor(
    private route: ActivatedRoute,
    private router: RouterExtensions,
    private productService: ProductService,
  ) {
    const id = Number(this.route.snapshot.params['id']);
    this.product.set(this.productService.getById(id));
  }

  /** Vuelve al listado. */
  goBack(): void {
    this.router.back();
  }

  /** Diálogo "action" para cambiar la categoría también desde el detalle. */
  async changeCategory(): Promise<void> {
    const current = this.product();
    if (!current) {
      return;
    }
    const choice = await action({
      title: `Categoría de "${current.name}"`,
      message: 'Selecciona una categoría',
      cancelButtonText: 'Cancelar',
      actions: CATEGORIES,
    });

    if (choice && choice !== 'Cancelar') {
      this.productService.updateCategory(current.id, choice);
      this.product.set(this.productService.getById(current.id));
      this.showToast(`Categoría actualizada a "${choice}"`);
    }
  }

  /** Gesto long-press sobre la tarjeta para alternar favorito + animación. */
  onCardLongPress(args: EventData): void {
    const current = this.product();
    if (!current) {
      return;
    }
    const isFav = this.productService.toggleFavorite(current.id);
    this.product.set(this.productService.getById(current.id));

    const view = args.object as View;
    view
      .animate({ opacity: 0.4, duration: 150 })
      .then(() => view.animate({ opacity: 1, duration: 150 }));

    this.showToast(
      isFav ? '❤️ Agregado a favoritos' : '💔 Quitado de favoritos',
    );
  }

  private showToast(message: string): void {
    new Toasty({
      text: message,
      duration: ToastDuration.SHORT,
      position: ToastPosition.BOTTOM,
    }).show();
  }
}
