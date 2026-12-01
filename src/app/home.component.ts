import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize, type Observable } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { BagService } from './bag.service';
import { collections, products } from './catalog';
import { AuthApiService } from './auth-api.service';
import { WishlistApiService } from './wishlist-api.service';
import { ProductApiService, ApiProduct, ApiProductVariant } from './product-api.service';
import { CartApiService } from './cart-api.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-home',
  template: `
    <main class="mx-auto max-w-[1600px] px-4 pb-20 pt-6 sm:px-8 lg:px-12">
      <section
        class="relative isolate overflow-hidden rounded-3xl bg-[#301629] px-6 py-10 text-white sm:px-12 sm:py-14 lg:px-16"
        aria-labelledby="hero-title"
      >
        <img
          class="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
          alt=""
        />
        <div
          class="absolute inset-0 -z-10 bg-gradient-to-r from-[#24151e] via-[#3b1b2e]/80 to-transparent"
        ></div>
        <p class="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-pink-200 sm:text-sm">
          The big style edit
        </p>
        <h1
          id="hero-title"
          class="max-w-2xl text-4xl font-black leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          A little more <span class="text-pink-300">you.</span>
        </h1>
        <p class="mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base">
          New-season looks, feel-good finds and up to 80% off your next favourite.
        </p>
        <a
          href="#shop-by-category"
          class="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#3d1830] transition hover:bg-pink-100"
        >
          Explore the sale <span aria-hidden="true">→</span>
        </a>
        <div class="mt-8 flex items-center gap-3 text-xs font-semibold tracking-wide text-white/80">
          <span class="h-px w-10 bg-pink-300"></span>
          FRESH FITS. BETTER MOOD.
        </div>
      </section>

      <section id="shop-by-category" class="pt-14 sm:pt-20">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand">
              Something for every you
            </p>
            <h2 class="mt-2 text-2xl font-black tracking-tight text-[#282c3f] sm:text-3xl">
              Shop by category
            </h2>
          </div>
          <p class="text-sm text-[#686b78]">Your next favourite is waiting.</p>
        </div>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-6">
          @for (collection of collections; track collection.title) {
            <a
              href="#trending"
              class="group overflow-hidden rounded-xl border border-[#f1d3c7] bg-[#fff3e7] text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              [attr.aria-label]="collection.title + ', ' + collection.offer + ', shop now'"
            >
              <div class="aspect-[0.88] overflow-hidden bg-[#f7ded2] p-2">
                <img
                  class="h-full w-full rounded-md object-cover transition duration-500 group-hover:scale-105"
                  [src]="collection.image"
                  [alt]="collection.title"
                  loading="lazy"
                />
              </div>
              <div class="px-2 pb-4 pt-3 sm:px-3">
                <h3 class="text-sm font-bold text-[#861451] sm:text-base">
                  {{ collection.title }}
                </h3>
                <p class="mt-1 text-lg font-black leading-tight text-[#a20e58] sm:text-xl">
                  {{ collection.offer }}
                </p>
                <span class="mt-1 inline-block text-xs font-semibold text-[#761344] sm:text-sm">
                  Shop Now <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          }
        </div>
      </section>

      <section id="trending" class="pt-14 sm:pt-20">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand">Picked for you</p>
            <h2 class="mt-2 text-2xl font-black tracking-tight text-[#282c3f] sm:text-3xl">
              The feel you like
            </h2>
          </div>
          <span class="text-sm text-[#686b78]">Easy on the eyes. Easier on the wallet.</span>
        </div>

        @if (addedProduct(); as productName) {
          <p
            class="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
            role="status"
          >
            {{ productName }} added to your bag.
          </p>
        }

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          @for (product of apiProducts(); track product.product_id_num) {
            <article class="group overflow-hidden rounded-xl border border-[#ececf0] bg-white">
              <div class="relative aspect-[0.78] overflow-hidden bg-[#f5f2f0]">
                <img
                  class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  [src]="product.primary_image?.product_image_url"
                  [alt]="product.primary_image?.product_image_alt_text ?? product.product_name"
                  loading="lazy"
                />
                <button
                  type="button"
                  class="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-brand shadow transition hover:scale-105"
                  [attr.aria-label]="
                    isWishlisted(product.product_id_num)
                      ? 'Remove from wishlist'
                      : 'Add to wishlist'
                  "
                  [attr.aria-pressed]="isWishlisted(product.product_id_num)"
                  [disabled]="isWishlistPending(product.product_id_num)"
                  (click)="toggleWishlist(product)"
                >
                  <svg
                    class="h-5 w-5 fill-none stroke-current stroke-2"
                    [class.fill-brand]="isWishlisted(product.product_id_num)"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M20.8 8.7c0 4.1-8.8 10.1-8.8 10.1S3.2 12.8 3.2 8.7a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z"
                    />
                  </svg>
                </button>
              </div>
              <div class="p-3">
                <p class="text-[11px] font-semibold text-[#848692]">
                  {{ product.category.product_category_name }}
                </p>
                <h3 class="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#282c3f]">
                  {{ product.product_name }}
                </h3>
                <div class="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span class="text-sm font-bold text-[#282c3f]">{{
                    product.product_selling_price | currency: 'INR' : 'symbol-narrow' : '1.0-0'
                  }}</span>
                  <span class="text-xs text-[#9698a1] line-through">{{
                    product.product_mrp_price | currency: 'INR' : 'symbol-narrow' : '1.0-0'
                  }}</span>
                </div>
                @if (cartVariantProductId() !== product.product_id_num) {
                  <button
                    type="button"
                    class="mt-3 w-full rounded-lg border border-brand px-3 py-2 text-xs font-bold text-brand transition hover:bg-brand hover:text-white disabled:opacity-50"
                    [disabled]="loadingCartVariantsFor() !== null"
                    (click)="chooseCartVariant(product)"
                  >
                    {{
                      loadingCartVariantsFor() === product.product_id_num
                        ? 'Loading sizes...'
                        : 'Choose size'
                    }}
                  </button>
                } @else {
                  <label class="mt-3 block">
                    <span class="mb-1 block text-xs font-semibold text-[#555866]"
                      >Choose size and color</span
                    >
                    <select
                      class="w-full rounded-lg border border-[#d9dae1] px-3 py-2 text-sm"
                      [value]="selectedCartVariantId() ?? ''"
                      (change)="selectCartVariant($event)"
                    >
                      <option value="">Select a variant</option>
                      @for (variant of cartVariants(); track variant.product_variant_id_num) {
                        <option [value]="variant.product_variant_id_num">
                          {{ variant.product_variant_size_label }} /
                          {{ variant.product_variant_color_name }}
                          ({{ variant.product_variant_stock_quantity }} left)
                        </option>
                      }
                    </select>
                  </label>

                  @if (cartVariants().length > 0) {
                    <button
                      type="button"
                      class="mt-2 w-full rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
                      [disabled]="
                        selectedCartVariantId() === null ||
                        addingCartProductId() === product.product_id_num
                      "
                      (click)="addSelectedVariantToBag(product)"
                    >
                      {{
                        addingCartProductId() === product.product_id_num
                          ? 'Adding...'
                          : 'Add to bag'
                      }}
                    </button>
                  }
                }
              </div>
            </article>
          }
        </div>
        @if (cartActionMessage()) {
          <p
            class="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            role="alert"
          >
            {{ cartActionMessage() }}
          </p>
        }
        @if (wishlistMessage()) {
          <p class="mt-4 text-sm font-semibold text-[#686b78]" role="status">
            {{ wishlistMessage() }}
          </p>
        }
      </section>

      <section
        class="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-soft p-6 sm:mt-20 sm:flex-row sm:items-center sm:p-9"
      >
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-[#a22661]">
            A better kind of inbox
          </p>
          <h2 class="mt-2 text-xl font-black text-[#282c3f] sm:text-2xl">
            Good things, occasionally.
          </h2>
          <p class="mt-1 text-sm text-[#686b78]">Get first dibs on new drops and little treats.</p>
        </div>
        <a
          routerLink="/profile"
          class="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          Create your account
        </a>
      </section>
    </main>
  `,
})
export class HomeComponent implements OnInit {
  private readonly productApi = inject(ProductApiService);
  private readonly authApi = inject(AuthApiService);
  private readonly wishlistApi = inject(WishlistApiService);
  private readonly router = inject(Router);

  protected readonly bag = inject(BagService);
  protected readonly collections = collections;
  protected readonly apiProducts = signal<ApiProduct[]>([]);
  protected readonly loading = signal(true);
  protected readonly catalogError = signal('');
  protected readonly addedProduct = signal('');
  protected readonly wishlistProductIds = signal<Set<number>>(new Set());
  protected readonly wishlistPendingIds = signal<Set<number>>(new Set());
  protected readonly wishlistMessage = signal('');

  private readonly cartApi = inject(CartApiService);

  protected readonly cartVariantProductId = signal<number | null>(null);
  protected readonly cartVariants = signal<ApiProductVariant[]>([]);
  protected readonly selectedCartVariantId = signal<number | null>(null);
  protected readonly loadingCartVariantsFor = signal<number | null>(null);
  protected readonly addingCartProductId = signal<number | null>(null);
  protected readonly cartActionMessage = signal('');

  ngOnInit(): void {
    this.productApi
      .findAll()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (products) => this.apiProducts.set(products),
        error: (error: unknown) => {
          this.catalogError.set(
            error instanceof HttpErrorResponse
              ? 'Products could not be loaded.'
              : 'Something went wrong.',
          );
        },
      });

    if (this.authApi.getAccessToken()) {
      this.wishlistApi.findAll().subscribe({
        next: (items) =>
          this.wishlistProductIds.set(new Set(items.map((item) => item.product.product_id_num))),
        error: () => this.wishlistMessage.set('Wishlist status could not be loaded.'),
      });
    }
  }

  protected isWishlisted(productIdNum: number): boolean {
    return this.wishlistProductIds().has(productIdNum);
  }

  protected isWishlistPending(productIdNum: number): boolean {
    return this.wishlistPendingIds().has(productIdNum);
  }

  protected toggleWishlist(product: ApiProduct): void {
    if (!this.authApi.getAccessToken()) {
      void this.router.navigate(['/auth']);
      return;
    }

    const productIdNum = product.product_id_num;
    if (this.isWishlistPending(productIdNum)) {
      return;
    }

    this.wishlistMessage.set('');
    this.wishlistPendingIds.update((ids) => new Set(ids).add(productIdNum));
    const request: Observable<unknown> = this.isWishlisted(productIdNum)
      ? this.wishlistApi.remove(productIdNum)
      : this.wishlistApi.add(productIdNum);

    request
      .pipe(
        finalize(() => {
          this.wishlistPendingIds.update((ids) => {
            const nextIds = new Set(ids);
            nextIds.delete(productIdNum);
            return nextIds;
          });
        }),
      )
      .subscribe({
        next: () => {
          this.wishlistProductIds.update((ids) => {
            const nextIds = new Set(ids);
            if (nextIds.has(productIdNum)) {
              nextIds.delete(productIdNum);
            } else {
              nextIds.add(productIdNum);
            }
            return nextIds;
          });
          this.wishlistMessage.set(
            this.isWishlisted(productIdNum)
              ? `${product.product_name} added to your wishlist.`
              : `${product.product_name} removed from your wishlist.`,
          );
        },
        error: (error: unknown) => {
          this.wishlistMessage.set(
            error instanceof HttpErrorResponse && error.status === 0
              ? 'Could not reach the server. Check that the backend is running.'
              : 'Wishlist could not be updated. Please try again.',
          );
        },
      });
  }

  protected addApiProduct(product: ApiProduct): void {
    const bagProduct = {
      id: product.product_slug,
      name: product.product_name,
      category: product.category.product_category_name,
      price: Number(product.product_selling_price),
      originalPrice: Number(product.product_mrp_price),
      image: product.primary_image?.product_image_url ?? '',
    };
    this.bag.add(bagProduct);
    this.addedProduct.set(product.product_name);
    window.setTimeout(() => this.addedProduct.set(''), 2400);
  }

  protected addToBag(name: string, product: (typeof products)[number]): void {
    this.bag.add(product);
    this.addedProduct.set(name);
    window.setTimeout(() => this.addedProduct.set(''), 2400);
  }

  protected chooseCartVariant(product: ApiProduct): void {
    if (!this.authApi.getAccessToken()) {
      void this.router.navigate(['/auth']);
      return;
    }

    this.cartActionMessage.set('');
    this.loadingCartVariantsFor.set(product.product_id_num);

    this.productApi
      .findBySlug(product.product_slug)
      .pipe(finalize(() => this.loadingCartVariantsFor.set(null)))
      .subscribe({
        next: (details) => {
          const available = details.variants.filter(
            (variant) =>
              variant.product_variant_is_active && variant.product_variant_stock_quantity > 0,
          );

          this.cartVariantProductId.set(product.product_id_num);
          this.cartVariants.set(available);
          this.selectedCartVariantId.set(null);

          if (available.length === 0) {
            this.cartActionMessage.set('This product is currently out of stock.');
          }
        },
        error: () => {
          this.cartActionMessage.set('Product size could not be loaded. Please try again.');
        },
      });
  }
  protected selectCartVariant(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedCartVariantId.set(value ? Number(value) : null);
  }

  protected addSelectedVariantToBag(product: ApiProduct): void {
    const variantId = this.selectedCartVariantId();

    if (variantId === null || this.addingCartProductId() !== null) {
      return;
    }

    if (!this.authApi.getAccessToken()) {
      void this.router.navigate(['/auth']);
      return;
    }

    this.cartActionMessage.set('');
    this.addingCartProductId.set(product.product_id_num);

    this.cartApi
      .addItem(variantId, 1)
      .pipe(finalize(() => this.addingCartProductId.set(null)))
      .subscribe({
        next: () => {
          this.bag.add({
            id: String(variantId),
            name: product.product_name,
            category: product.category.product_category_name,
            price: Number(product.product_selling_price),
            originalPrice: Number(product.product_mrp_price),
            image: product.primary_image?.product_image_url ?? '',
          });

          this.addedProduct.set(product.product_name);
          this.cartVariantProductId.set(null);
          this.cartVariants.set([]);
          this.selectedCartVariantId.set(null);
          window.setTimeout(() => this.addedProduct.set(''), 2400);
        },
        error: (error: unknown) => {
          this.cartActionMessage.set(
            error instanceof HttpErrorResponse && error.status === 0
              ? 'Could not reach the server. Check that the backend is running.'
              : 'Could not add this item to your bag. Please check stock and try again.',
          );
        },
      });
  }
}
