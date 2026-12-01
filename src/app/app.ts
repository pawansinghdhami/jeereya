import { Component, inject, signal, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BagService } from './bag.service';
import { WishlistApiService } from './wishlist-api.service';
import { AuthApiService } from './auth-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { CartApiService } from './cart-api.service';

interface MegaMenuGroup {
  title: string;
  items: string[];
}

@Component({
  imports: [NgClass, RouterLink, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly bag = inject(BagService);
  protected readonly categories = ['WOMEN', 'KIDS', 'GENZ'];
  protected readonly activeCategory = signal<string | null>(null);
  protected readonly openMenu = signal<string | null>(null);
  protected readonly wishlist = inject(WishlistApiService);
  private readonly authApi = inject(AuthApiService);
  protected readonly wishlistLoadError = signal('');
  protected readonly canRetryWishlistCount = signal(false);
  private readonly cartApi = inject(CartApiService);
  protected readonly cartLoadError = signal('');

  protected readonly profileMenuOpen = signal(false);
  protected readonly profileMenuAuthenticated = signal(false);

  protected readonly megaMenus: Record<string, MegaMenuGroup[][]> = {
    WOMEN: [
      [
        {
          title: 'Indian & Fusion Wear',
          items: [
            'Kurtas & Suits',
            'Kurtis, Tunics & Tops',
            'Sarees',
            'Ethnic Wear',
            'Leggings, Salwars & Churidars',
            'Skirts & Palazzos',
            'Dress Materials',
          ],
        },
        { title: 'Belts, Scarves & More', items: [] },
        { title: 'Watches & Wearables', items: [] },
      ],
      [
        {
          title: 'Western Wear',
          items: [
            'Dresses',
            'Tops',
            'T-Shirts',
            'Jeans',
            'Trousers & Capris',
            'Shorts & Skirts',
            'Co-ords',
            'Jumpsuits',
            'Sweaters & Sweatshirts',
            'Jackets & Coats',
          ],
        },
        { title: 'Plus Size', items: [] },
      ],
      [
        { title: 'Maternity', items: [] },
        { title: 'Sunglasses & Frames', items: [] },
        {
          title: 'Footwear',
          items: ['Flats', 'Casual Shoes', 'Heels', 'Boots', 'Sports Shoes'],
        },
        {
          title: 'Sports & Active Wear',
          items: ['Clothing', 'Footwear', 'Sports Accessories', 'Sports Equipment'],
        },
      ],
      [
        {
          title: 'Lingerie & Sleepwear',
          items: [
            'Bras',
            'Briefs',
            'Shapewear',
            'Sleepwear & Loungewear',
            'Swimwear',
            'Camisoles & Thermals',
          ],
        },
        {
          title: 'Beauty & Personal Care',
          items: ['Makeup', 'Skincare', 'Premium Beauty', 'Lipsticks', 'Fragrances'],
        },
      ],
      [
        {
          title: 'Gadgets',
          items: ['Smart Wearables', 'Fitness Gadgets', 'Headphones', 'Speakers'],
        },
        {
          title: 'Jewellery',
          items: ['Fashion Jewellery', 'Fine Jewellery', 'Earrings'],
        },
        { title: 'Backpacks', items: [] },
        { title: 'Handbags, Bags & Wallets', items: [] },
        { title: 'Luggages & Trolleys', items: [] },
      ],
    ],
    KIDS: [
      [
        { title: 'Boys Clothing', items: ['T-Shirts', 'Shirts', 'Jeans', 'Shorts', 'Ethnic Wear'] },
        { title: 'Boys Footwear', items: ['Casual Shoes', 'Sports Shoes', 'Sandals'] },
      ],
      [
        { title: 'Girls Clothing', items: ['Dresses', 'Tops', 'Jeans', 'Skirts', 'Ethnic Wear'] },
        { title: 'Girls Footwear', items: ['Flats', 'Casual Shoes', 'Sports Shoes'] },
      ],
      [
        { title: 'Infants', items: ['Bodysuits', 'Rompers', 'Clothing Sets', 'Soft Toys'] },
        { title: 'Toys & Games', items: ['Learning Toys', 'Activity Toys', 'Soft Toys'] },
      ],
      [
        { title: 'Kids Accessories', items: ['Bags', 'Watches', 'Sunglasses', 'Hair Accessories'] },
        { title: 'Kids Home', items: ['Bedding', 'Bath', 'Room Decor'] },
      ],
      [{ title: 'Brands', items: ['Babycare', 'Mini Style', 'Playtime', 'Everyday Essentials'] }],
    ],
    GENZ: [
      [
        { title: 'Clothing', items: ['Tops', 'T-Shirts', 'Shirts', 'Dresses', 'Co-ords'] },
        { title: 'Bottomwear', items: ['Jeans', 'Trousers', 'Shorts', 'Skirts'] },
      ],
      [
        { title: 'Footwear', items: ['Sneakers', 'Casual Shoes', 'Boots', 'Sandals'] },
        { title: 'Accessories', items: ['Bags', 'Jewellery', 'Sunglasses', 'Caps'] },
      ],
      [
        { title: 'Beauty', items: ['Makeup', 'Skincare', 'Fragrances', 'Nail Care'] },
        { title: 'Activewear', items: ['Tops', 'Leggings', 'Sports Shoes'] },
      ],
      [{ title: 'Trending Now', items: ['Streetwear', 'Denim Edit', 'Party Fits', 'New Drops'] }],
      [{ title: 'Discover', items: ['New Arrivals', 'Best Sellers', 'Brands'] }],
    ],
  };

  protected openProfileMenu(): void {
    // Hover/focus par current login state dobara check hoti hai.
    this.profileMenuAuthenticated.set(Boolean(this.authApi.getAccessToken()));
    this.profileMenuOpen.set(true);
  }

  protected closeProfileMenu(): void {
    this.profileMenuOpen.set(false);
  }

  protected closeProfileMenuOnFocusOut(event: FocusEvent): void {
    const container = event.currentTarget;
    const nextTarget = event.relatedTarget;
    // focus dropdown ke andar ja rha ho to menu khula rehne do.
    if (
      container instanceof HTMLElement &&
      nextTarget instanceof Node &&
      container.contains(nextTarget)
    ) {
      return;
    }
    this.closeProfileMenu();
  }

  protected openMegaMenu(category: string): void {
    this.activeCategory.set(category);
    this.openMenu.set(category);
  }

  protected openMegaMenuFromClick(event: MouseEvent, category: string): void {
    event.preventDefault();
    this.openMegaMenu(category);
  }

  protected closeMegaMenu(): void {
    this.openMenu.set(null);
    this.activeCategory.set(null);
  }

  protected closeMegaMenuOnFocusOut(event: FocusEvent): void {
    const nextTarget = event.relatedTarget;
    if (
      nextTarget instanceof HTMLElement &&
      (nextTarget.closest('.category-nav') || nextTarget.closest('.mega-menu'))
    ) {
      return;
    }

    this.closeMegaMenu();
  }

  ngOnInit(): void {
    this.loadWishlistCount();
    this.loadCart();
  }

  protected loadCart(): void {
    this.cartLoadError.set('');

    // Guest cart ko clear ya replace mat karo.
    if (!this.authApi.getAccessToken()) {
      return;
    }

    this.cartApi.getItems().subscribe({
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
      error: (error: unknown) => {
        this.cartLoadError.set(
          error instanceof HttpErrorResponse && error.status === 0
            ? 'Could not reach the server. Cart count could not be loaded.'
            : 'Cart count could not be loaded. Please retry.',
        );
      },
    });
  }

  protected loadWishlistCount(): void {
    this.wishlistLoadError.set('');
    this.canRetryWishlistCount.set(false);

    if (!this.authApi.getAccessToken()) {
      this.wishlist.clear();
      return;
    }

    this.wishlist.findAll().subscribe({
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          this.authApi.clearAccessToken();
          this.wishlist.clear();
          this.wishlistLoadError.set('Your session expired. Please log in again.');
          return;
        }

        this.canRetryWishlistCount.set(true);
        this.wishlistLoadError.set(
          error instanceof HttpErrorResponse && error.status === 0
            ? 'Could not reach the server. Check your connection and retry.'
            : 'Wishlist count could not be loaded. Please retry.',
        );
      },
    });
  }
}
