import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApiService } from './auth-api.service';
import { CartApiService } from './cart-api.service';
import { finalize } from 'rxjs';
import { BagItem, BagService } from './bag.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-bag',
  template: `
    <main class="mx-auto min-h-[70vh] max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand">Almost yours</p>
      <h1 class="mt-2 text-3xl font-black tracking-tight text-[#282c3f] sm:text-4xl">Your bag</h1>
      <p class="mt-2 text-sm text-[#686b78]">Good picks. Great prices. One happy bag.</p>
      @if (actionError()) {
        <p
          class="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          role="alert"
        >
          {{ actionError() }}
        </p>
      }
      @if (loading()) {
        <p role="status">Loading your bag...</p>
      } @else if (loadError()) {
        <p role="alert">{{ loadError() }}</p>
      } @else if (bag.items().length === 0) {
        <section
          class="mx-auto mt-10 max-w-xl rounded-2xl border border-dashed border-[#dfc3cf] bg-[#fffafd] px-6 py-12 text-center sm:py-16"
        >
          <div
            class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-2xl text-brand"
            aria-hidden="true"
          >
            ♡
          </div>
          <h2 class="mt-5 text-xl font-bold text-[#282c3f]">Your bag's taking a little breather</h2>
          <p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#686b78]">
            It's a great time to find something that feels like you. Your next favourite is just a
            click away.
          </p>
          <a
            routerLink="/"
            class="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Find your favourite
          </a>
        </section>
      } @else {
        <div class="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <section class="overflow-hidden rounded-2xl border border-[#ececf0] bg-white">
            <div class="flex items-center justify-between border-b border-[#ececf0] px-5 py-4">
              <h2 class="font-bold text-[#282c3f]">Shopping bag</h2>
              <span class="text-xs font-semibold text-[#777986]">{{ bag.count() }} item(s)</span>
            </div>
            <div class="divide-y divide-[#ececf0]">
              @for (item of bag.items(); track item.product.id) {
                <article class="flex gap-4 p-4 sm:p-5">
                  <img
                    class="h-32 w-24 shrink-0 rounded-lg bg-[#f5f2f0] object-cover sm:h-36 sm:w-28"
                    [src]="item.product.image"
                    [alt]="item.product.name"
                  />
                  <div class="flex min-w-0 flex-1 flex-col">
                    <div class="flex items-start justify-between gap-3">
                      <div>
                        <p class="text-xs font-semibold text-[#858794]">
                          {{ item.product.category }}
                        </p>
                        <h3 class="mt-1 text-sm font-bold leading-5 text-[#282c3f]">
                          {{ item.product.name }}
                        </h3>
                      </div>
                      <button
                        type="button"
                        class="rounded px-2 py-1 text-xs font-semibold text-[#777986] hover:bg-[#f8f8fa] hover:text-brand"
                        [attr.aria-label]="'Remove ' + item.product.name"
                        (click)="removeCartItem(item)"
                      >
                        Remove
                      </button>
                    </div>
                    <p class="mt-2 text-sm font-bold text-[#282c3f]">
                      {{ item.product.price | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}
                      <span class="ml-1 text-xs font-normal text-[#9698a1] line-through">{{
                        item.product.originalPrice | currency: 'INR' : 'symbol-narrow' : '1.0-0'
                      }}</span>
                    </p>
                    <div class="mt-auto flex items-center justify-between pt-3">
                      <div class="inline-flex items-center rounded-full border border-[#dedee4]">
                        <button
                          type="button"
                          class="grid h-8 w-8 place-items-center text-base font-semibold text-[#555866] hover:text-brand"
                          [attr.aria-label]="'Decrease quantity of ' + item.product.name"
                          (click)="changeCartQuantity(item, -1)"
                        >
                          −
                        </button>
                        <span class="min-w-8 text-center text-xs font-bold text-[#282c3f]">{{
                          item.quantity
                        }}</span>
                        <button
                          type="button"
                          class="grid h-8 w-8 place-items-center text-base font-semibold text-[#555866] hover:text-brand"
                          [attr.aria-label]="'Increase quantity of ' + item.product.name"
                          (click)="changeCartQuantity(item, 1)"
                        >
                          +
                        </button>
                      </div>
                      <span class="text-sm font-bold text-[#282c3f]">
                        {{
                          item.product.price * item.quantity
                            | currency: 'INR' : 'symbol-narrow' : '1.0-0'
                        }}
                      </span>
                    </div>
                  </div>
                </article>
              }
            </div>
          </section>

          <aside class="rounded-2xl border border-[#ececf0] bg-white p-5 shadow-sm">
            <h2 class="font-bold text-[#282c3f]">Price details</h2>
            <div class="mt-5 space-y-3 text-sm">
              <div class="flex justify-between text-[#686b78]">
                <span>Subtotal ({{ bag.count() }} item(s))</span>
                <span>{{ bag.subtotal() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>
              </div>
              <div class="flex justify-between text-[#686b78]">
                <span>Delivery</span>
                <span class="font-semibold text-emerald-700">FREE</span>
              </div>
              <div class="border-t border-dashed border-[#dedee4] pt-3">
                <div class="flex justify-between font-bold text-[#282c3f]">
                  <span>Total amount</span>
                  <span>{{ bag.subtotal() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>
                </div>
              </div>
            </div>
            <p
              class="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800"
            >
              Nice! You've got free delivery.
            </p>
            <button
              type="button"
              class="mt-5 w-full rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
              (click)="checkoutMessage = 'Checkout is coming soon. Your bag is saved for now.'"
            >
              Continue to checkout
            </button>
            @if (checkoutMessage) {
              <p class="mt-3 text-center text-xs text-[#686b78]" role="status">
                {{ checkoutMessage }}
              </p>
            }
            <a
              routerLink="/"
              class="mt-4 block text-center text-xs font-semibold text-brand hover:underline"
            >
              Keep exploring
            </a>
          </aside>
        </div>
      }
    </main>
  `,
})
export class BagComponent {
  protected readonly bag = inject(BagService);
  protected checkoutMessage = '';

  protected readonly loading = signal(false);
  protected readonly loadError = signal('');
  private readonly authApi = inject(AuthApiService);
  private readonly cartApi = inject(CartApiService);

  protected readonly actionError = signal('');
  protected readonly pendingCartItemId = signal<number | null>(null);

  ngOnInit(): void {
    if (!this.authApi.getAccessToken()) {
      return;
    }

    this.loading.set(true);
    this.cartApi
      .getItems()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (rows) => {
          this.bag.setItems(
            rows.map((row) => {
              const variant = row.productVariant;
              const product = variant.product;
              const image =
                product.images.find((entry) => entry.is_primary_product_image) ??
                [...product.images].sort(
                  (first, second) =>
                    first.product_image_display_order - second.product_image_display_order,
                )[0];

              return {
                cartItemIdNum: row.cart_item_id_num,
                product: {
                  id: String(variant.product_variant_id_num),
                  name: product.product_name,
                  category: product.category.product_category_name,
                  price: Number(product.product_selling_price),
                  originalPrice: Number(product.product_mrp_price),
                  image: image?.product_image_url ?? '',
                },
                quantity: row.cart_items_quantity,
              };
            }),
          );
        },
        error: () => {
          this.loadError.set('Your cart could not be loaded. Please try again.');
        },
      });
  }

  protected changeCartQuantity(item: BagItem, change: number): void {
    if (this.pendingCartItemId() !== null) {
      return;
    }

    const nextQuantity = item.quantity + change;

    if (nextQuantity < 1) {
      this.removeCartItem(item);
      return;
    }

    if (item.cartItemIdNum === undefined) {
      this.bag.changeQuantity(item.product.id, change);
      return;
    }

    this.actionError.set('');
    this.pendingCartItemId.set(item.cartItemIdNum);

    this.cartApi
      .updateItem(item.cartItemIdNum, nextQuantity)
      .pipe(finalize(() => this.pendingCartItemId.set(null)))
      .subscribe({
        next: () => this.bag.changeQuantity(item.product.id, change),
        error: () => this.actionError.set('Quantity could not be updated. Please try again.'),
      });
  }

  protected removeCartItem(item: BagItem): void {
    if (this.pendingCartItemId() !== null) {
      return;
    }

    if (item.cartItemIdNum === undefined) {
      this.bag.remove(item.product.id);
      return;
    }

    this.actionError.set('');
    this.pendingCartItemId.set(item.cartItemIdNum);

    this.cartApi
      .removeItem(item.cartItemIdNum)
      .pipe(finalize(() => this.pendingCartItemId.set(null)))
      .subscribe({
        next: () => this.bag.remove(item.product.id),
        error: () => this.actionError.set('Item could not be removed. Please try again.'),
      });
  }
}
