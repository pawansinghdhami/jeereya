import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthApiService } from './auth-api.service';
import { WishlistApiService, WishlistItem } from './wishlist-api.service';
import { ProductApiService, ApiProductVariant } from './product-api.service';
import { CartApiService } from './cart-api.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-wishlist',
  template: `
    <main class="mx-auto min-h-[70vh] max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand">Your favourites</p>
      <h1 class="mt-2 text-3xl font-black tracking-tight text-[#282c3f] sm:text-4xl">
        My Wishlist
      </h1>
      <p class="mt-2 text-sm text-[#686b78]">Keep the pieces you love close by.</p>

      @if (!isLoggedIn()) {
        <section
          class="mt-8 rounded-2xl border border-[#ececf0] bg-white p-8 text-center shadow-sm"
        >
          <h2 class="text-lg font-bold text-[#282c3f]">Log in to see your wishlist</h2>
          <p class="mt-2 text-sm text-[#686b78]">
            Your saved favourites are linked to your account.
          </p>
          <a
            routerLink="/auth"
            class="mt-5 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Log in
          </a>
        </section>
      } @else if (loading()) {
        <p class="mt-8 text-sm text-[#686b78]" role="status">Loading your wishlist...</p>
      } @else if (error()) {
        <p
          class="mt-8 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          role="alert"
        >
          {{ error() }}
        </p>
      } @else if (items().length === 0) {
        <section class="mt-8 rounded-2xl bg-brand-soft p-8 text-center">
          <h2 class="text-lg font-bold text-[#282c3f]">Your wishlist is waiting for favourites</h2>
          <p class="mt-2 text-sm text-[#686b78]">Browse the collection and save what you love.</p>
          <a
            routerLink="/"
            class="mt-5 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Explore the collection
          </a>
        </section>
      } @else {
        <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          @for (item of items(); track item.wishlist_item_id_num) {
            <article class="overflow-hidden rounded-xl border border-[#ececf0] bg-white">
              <div class="aspect-[0.78] overflow-hidden bg-[#f5f2f0]">
                <img
                  class="h-full w-full object-cover"
                  [src]="imageUrl(item)"
                  [alt]="imageAlt(item)"
                  loading="lazy"
                />
              </div>
              <div class="p-3">
                <p class="text-[11px] font-semibold text-[#848692]">
                  {{ item.product.category.product_category_name }}
                </p>
                <h2 class="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#282c3f]">
                  {{ item.product.product_name }}
                </h2>
                <div class="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span class="text-sm font-bold text-[#282c3f]">
                    {{
                      item.product.product_selling_price
                        | currency: 'INR' : 'symbol-narrow' : '1.0-0'
                    }}
                  </span>
                  <span class="text-xs text-[#9698a1] line-through">
                    {{
                      item.product.product_mrp_price | currency: 'INR' : 'symbol-narrow' : '1.0-0'
                    }}
                  </span>
                </div>
                @if (variantProductId() !== item.product.product_id_num) {
                  <button
                    type="button"
                    class="mt-3 w-full rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
                    [disabled]="loadingVariantsFor() !== null"
                    (click)="chooseVariant(item)"
                  >
                    {{
                      loadingVariantsFor() === item.product.product_id_num
                        ? 'Loading sizes...'
                        : 'Move to bag'
                    }}
                  </button>
                } @else {
                  <label class="mt-3 block">
                    <span class="mb-1 block text-xs font-semibold text-[#555866]"
                      >Choose size and color</span
                    >
                    <select
                      class="w-full rounded-lg border border-[#d9dae1] px-3 py-2 text-sm"
                      [value]="selectedVariantId() ?? ''"
                      (change)="selectVariant($event)"
                    >
                      <option value="">Select a variant</option>
                      @for (variant of variantOptions(); track variant.product_variant_id_num) {
                        <option [value]="variant.product_variant_id_num">
                          {{ variant.product_variant_size_label }} /
                          {{ variant.product_variant_color_name }}
                          ({{ variant.product_variant_stock_quantity }} left)
                        </option>
                      }
                    </select>
                  </label>

                  @if (variantOptions().length > 0) {
                    <button
                      type="button"
                      class="mt-2 w-full rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
                      [disabled]="
                        selectedVariantId() === null ||
                        movingProductId() === item.product.product_id_num
                      "
                      (click)="moveToBag(item)"
                    >
                      {{
                        movingProductId() === item.product.product_id_num
                          ? 'Moving...'
                          : 'Confirm move to bag'
                      }}
                    </button>
                  }
                }
                <button
                  type="button"
                  class="mt-3 w-full rounded-lg border border-[#d9dae1] px-3 py-2 text-xs font-bold text-[#555866] transition hover:border-red-300 hover:text-red-600 disabled:opacity-50"
                  [disabled]="removingProductId() === item.product.product_id_num"
                  (click)="remove(item.product.product_id_num)"
                >
                  {{
                    removingProductId() === item.product.product_id_num ? 'Removing...' : 'Remove'
                  }}
                </button>
              </div>
            </article>
          }
        </div>
        @if (actionMessage()) {
          <p
            class="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            role="alert"
          >
            {{ actionMessage() }}
          </p>
        }
      }
    </main>
  `,
})
export class WishlistComponent implements OnInit {
  private readonly authApi = inject(AuthApiService);
  private readonly wishlistApi = inject(WishlistApiService);
  protected readonly isLoggedIn = signal(Boolean(this.authApi.getAccessToken()));
  protected readonly items = signal<WishlistItem[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly removingProductId = signal<number | null>(null);

  private readonly productApi = inject(ProductApiService);
  private readonly cartApi = inject(CartApiService);
  private readonly router = inject(Router);

  protected readonly variantProductId = signal<number | null>(null);
  protected readonly variantOptions = signal<ApiProductVariant[]>([]);
  protected readonly selectedVariantId = signal<number | null>(null);
  protected readonly loadingVariantsFor = signal<number | null>(null);
  protected readonly movingProductId = signal<number | null>(null);
  protected readonly actionMessage = signal('');

  ngOnInit(): void {
    if (!this.isLoggedIn()) {
      return;
    }

    this.loading.set(true);
    this.wishlistApi
      .findAll()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (items) => this.items.set(items),
        error: (error: unknown) => this.error.set(this.getErrorMessage(error)),
      });
  }

  protected imageUrl(item: WishlistItem): string {
    const images = item.product.images ?? [];
    const image =
      images.find((entry) => entry.is_primary_product_image) ??
      [...images].sort(
        (first, second) => first.product_image_display_order - second.product_image_display_order,
      )[0];
    return image?.product_image_url ?? '';
  }

  protected imageAlt(item: WishlistItem): string {
    return (
      item.product.images.find((image) => image.product_image_url === this.imageUrl(item))
        ?.product_image_alt_text ?? item.product.product_name
    );
  }

  protected remove(productIdNum: number): void {
    if (this.removingProductId() !== null) {
      return;
    }

    this.error.set('');
    this.removingProductId.set(productIdNum);
    this.wishlistApi
      .remove(productIdNum)
      .pipe(finalize(() => this.removingProductId.set(null)))
      .subscribe({
        next: () =>
          this.items.update((items) =>
            items.filter((item) => item.product.product_id_num !== productIdNum),
          ),
        error: (error: unknown) => this.error.set(this.getErrorMessage(error)),
      });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 0) {
      return 'Could not reach the server. Check that the backend is running.';
    }
    return 'Your wishlist could not be updated. Please try again.';
  }

  protected chooseVariant(item: WishlistItem): void {
    const productId = item.product.product_id_num;

    this.error.set('');
    this.actionMessage.set('');
    this.loadingVariantsFor.set(productId);
    this.variantProductId.set(productId);
    this.variantOptions.set([]);
    this.selectedVariantId.set(null);

    this.productApi
      .findBySlug(item.product.product_slug)
      .pipe(finalize(() => this.loadingVariantsFor.set(null)))
      .subscribe({
        next: (product) => {
          const availableVariants = product.variants.filter(
            (variant) =>
              variant.product_variant_is_active && variant.product_variant_stock_quantity > 0,
          );

          this.variantOptions.set(availableVariants);

          if (availableVariants.length === 0) {
            this.actionMessage.set('This product is currently out of stock.');
          }
        },
        error: (error: unknown) => {
          this.actionMessage.set(this.getErrorMessage(error));
        },
      });
  }

  protected selectVariant(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedVariantId.set(value ? Number(value) : null);
  }

  protected moveToBag(item: WishlistItem): void {
    const productId = item.product.product_id_num;
    const variantId = this.selectedVariantId();

    if (variantId === null || this.movingProductId() !== null) {
      return;
    }

    this.actionMessage.set('');
    this.movingProductId.set(productId);

    this.cartApi
      .addToCartFromWishlist(productId, variantId)
      .pipe(finalize(() => this.movingProductId.set(null)))
      .subscribe({
        next: () => {
          this.wishlistApi.removeFromCount(productId);
          this.items.update((items) =>
            items.filter((entry) => entry.product.product_id_num !== productId),
          );
          void this.router.navigate(['/bag']);
        },
        error: (error: unknown) => {
          this.actionMessage.set(this.getErrorMessage(error));
        },
      });
  }
}
