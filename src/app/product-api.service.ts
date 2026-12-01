import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface ApiCategory {
  product_category_id_num: number;
  product_category_name: string;
  product_category_slug: string;
}

export interface ApiPrimaryImage {
  product_image_url: string;
  product_image_alt_text: string | null;
}

export interface ApiProduct {
  product_id_num: number;
  product_name: string;
  product_slug: string;
  product_description?: string | null;
  product_mrp_price: string;
  product_selling_price: string;
  category: ApiCategory;
  primary_image: ApiPrimaryImage | null;
}

export interface ApiProductVariant {
  product_variant_id_num: number;
  product_variant_sku: string;
  product_variant_size_label: string;
  product_variant_color_name: string;
  product_variant_stock_quantity: number;
  product_variant_is_active: boolean;
}

export interface ApiProductDetail extends ApiProduct {
  variants: ApiProductVariant[];
}

@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://192.168.31.243:3000';

  findAll(): Observable<ApiProduct[]> {
    return this.http.get<ApiProduct[]>(`${(this.baseUrl)}/products`);
  }

  findBySlug(slug: string): Observable<ApiProductDetail> {
    return this.http.get<ApiProductDetail>(`${this.baseUrl}/products/${slug}`);
  }
}
