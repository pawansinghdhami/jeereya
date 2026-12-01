import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthApiService } from './auth-api.service';

export interface CartProductImage {
  product_image_url: string;
  product_image_alt_text: string | null;
  is_primary_product_image: boolean;
  product_image_display_order: number;
}

export interface CartItemResponse {
  cart_item_id_num: number;
  cart_items_quantity: number;
  productVariant: {
    product_variant_id_num: number;
    product_variant_size_label: string;
    product_variant_color_name: string;
    product: {
      product_id_num: number;
      product_name: string;
      product_mrp_price: string;
      product_selling_price: string;
      category: {
        product_category_name: string;
      };
      images: CartProductImage[];
    };
  };
}

@Injectable({ providedIn: 'root' })
export class CartApiService {
  private readonly http = inject(HttpClient);
  private readonly authApi = inject(AuthApiService);
  private readonly baseUrl = 'http://192.168.31.243:3000/cart';

  addToCartFromWishlist(
    productIdNum: number,
    productVariantIdNum: number,
  ): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${this.baseUrl}/wishlist/items/${productIdNum}/move`,
      { product_variant_id_num: productVariantIdNum },
      { headers: this.authHeaders() },
    );
  }

  getItems(): Observable<CartItemResponse[]> {
    return this.http.get<CartItemResponse[]>(`${this.baseUrl}/items`, {
      headers: this.authHeaders(),
    });
  }

  private authHeaders(): HttpHeaders {
    const token = this.authApi.getAccessToken();
    if (!token) {
      throw new Error('An access token is required to use the cart.');
    }

    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  addItem(productVariantIdNum: number, quantity: 1): Observable<{ cart_item_id_num: number }> {
    return this.http.post<{ cart_item_id_num: number }>(
      `${this.baseUrl}/items`,
      {
        product_variant_id_num: productVariantIdNum,
        quantity,
      },
      { headers: this.authHeaders() },
    );
  }

  updateItem(
    cartItemIdNum: number,
    quantity: number,
  ): Observable<{ cart_item_id_num: number; cart_items_quantity: number }> {
    return this.http.patch<{
      cart_item_id_num: number;
      cart_items_quantity: number;
    }>(`${this.baseUrl}/items/${cartItemIdNum}`, { quantity }, { headers: this.authHeaders() });
  }

  removeItem(cartItemIdNum: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/items/${cartItemIdNum}`, {
      headers: this.authHeaders(),
    });
  }
}
