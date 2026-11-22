import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { RouterLink } from '@angular/router';
import { BagService } from './bag.service';
import { collections, products } from './catalog';
import { ProductApiService, ApiProduct } from './product-api.service';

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
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand">
              Picked for you
            </p>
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
              </div>
              <div class="p-3">
                <p class="text-[11px] font-semibold text-[#848692]">{{ product.category.product_category_name }}</p>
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
                <button
                  type="button"
                  class="mt-3 w-full rounded-lg border border-brand px-3 py-2 text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
                  (click)="addApiProduct(product)"
                >
                  Add to bag
                </button>
              </div>
            </article>
          }
        </div>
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

  protected readonly bag = inject(BagService);
  protected readonly collections = collections;
  protected readonly apiProducts = signal<ApiProduct[]>([]);
  protected readonly loading = signal(true);
  protected readonly catalogError = signal('');
  protected readonly addedProduct = signal('');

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
}
