import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthApiService } from './auth-api.service';
import { computed, signal } from '@angular/core';

export interface WishlistImage {
  product_image_url: string;
  product_image_alt_text: string | null;
  product_image_display_order: number;
  is_primary_product_image: boolean;
}

export interface WishlistProduct {
  product_id_num: number;
  product_name: string;
  product_slug: string;
  product_mrp_price: string;
  product_selling_price: string;
  category: {
    product_category_name: string;
  };
  images: WishlistImage[];
}

export interface WishlistItem {
  wishlist_item_id_num: number;
  product: WishlistProduct;
}

@Injectable({ providedIn: 'root' })
export class WishlistApiService {
  private readonly http = inject(HttpClient);
  private readonly authApi = inject(AuthApiService);
  private readonly baseUrl = 'http://192.168.31.243:3000/cart/wishlist';
  private readonly productIds = signal<ReadonlySet<number>>(new Set());
  readonly count = computed(() => this.productIds().size);

  clear(): void {
    this.productIds.set(new Set());
  }

  findAll(): Observable<WishlistItem[]> {
    return this.http
      .get<WishlistItem[]>(this.baseUrl, {
        headers: this.authHeaders(),
      })
      .pipe(
        tap((items) => {
          this.productIds.set(new Set(items.map((item) => item.product.product_id_num)));
        }),
      );
  }

  add(productIdNum: number): Observable<WishlistItem> {
    return this.http
      .post<WishlistItem>(
        `${this.baseUrl}/items`,
        { product_id_num: productIdNum },
        { headers: this.authHeaders() },
      )
      .pipe(
        tap(() => {
          this.productIds.update((ids) => new Set(ids).add(productIdNum));
        }),
      );
  }

  remove(productIdNum: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/items/${productIdNum}`, {
        headers: this.authHeaders(),
      })
      .pipe(
        tap(() => {
          this.productIds.update((ids) => {
            const updateIds = new Set(ids);
            updateIds.delete(productIdNum);
            return updateIds;
          });
        }),
      );
  }

  private authHeaders(): HttpHeaders {
    const token = this.authApi.getAccessToken();
    if (!token) {
      throw new Error('An access token is required to use the wishlist.');
    }

    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  removeFromCount(productIdNum: number): void {
    this.productIds.update((ids) => {
      const updatedIds = new Set(ids);
      updatedIds.delete(productIdNum);
      return updatedIds;
    });
  }
}
