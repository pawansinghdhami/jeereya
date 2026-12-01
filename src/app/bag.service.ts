import { Injectable, computed, signal } from '@angular/core';
import { Product } from './catalog';

export interface BagItem {
  product: Product;
  quantity: number;
  cartItemIdNum?: number;
}

@Injectable({ providedIn: 'root' })
export class BagService {
  readonly items = signal<BagItem[]>([]);
  readonly count = computed(() => this.items().reduce((total, item) => total + item.quantity, 0));
  readonly subtotal = computed(() =>
    this.items().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );

  add(product: Product): void {
    this.items.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...items, { product, quantity: 1 }];
    });
  }

  changeQuantity(productId: string, change: number): void {
    this.items.update((items) =>
      items
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  remove(productId: string): void {
    this.items.update((items) => items.filter((item) => item.product.id !== productId));
  }

  setItems(items: BagItem[]): void {
    this.items.set(items);
  }
}
