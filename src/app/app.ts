import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BagService } from './bag.service';

interface MegaMenuGroup {
  title: string;
  items: string[];
}

@Component({
  imports: [NgClass, RouterLink, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly bag = inject(BagService);
  protected readonly categories = [
    'WOMEN',
    'KIDS',
    'HOME',
    'GENZ',
  ];
  protected readonly activeCategory = signal('WOMEN');
  protected readonly openMenu = signal<string | null>(null);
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
      [
        { title: 'Brands', items: ['Babycare', 'Mini Style', 'Playtime', 'Everyday Essentials'] },
      ],
    ],
    HOME: [
      [
        { title: 'Bed Linen', items: ['Bedsheets', 'Bedding Sets', 'Blankets', 'Pillows'] },
        { title: 'Bath', items: ['Bath Towels', 'Hand Towels', 'Bath Mats'] },
      ],
      [
        { title: 'Home Decor', items: ['Plants & Planters', 'Clocks', 'Mirrors', 'Wall Decor'] },
        { title: 'Festive Decor', items: ['Decorative Lights', 'Candles', 'Wall Hangings'] },
      ],
      [
        { title: 'Kitchen & Dining', items: ['Dinnerware', 'Cups & Mugs', 'Cookware', 'Serveware'] },
        { title: 'Storage', items: ['Organisers', 'Baskets', 'Storage Boxes'] },
      ],
      [
        { title: 'Lighting', items: ['Floor Lamps', 'Table Lamps', 'Decorative Lights'] },
        { title: 'Furniture', items: ['Cushions', 'Rugs', 'Furniture Accessories'] },
      ],
      [
        { title: 'Brands', items: ['Home Essentials', 'Modern Living', 'Everyday Home'] },
      ],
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
      [
        { title: 'Trending Now', items: ['Streetwear', 'Denim Edit', 'Party Fits', 'New Drops'] },
      ],
      [
        { title: 'Discover', items: ['New Arrivals', 'Best Sellers', 'Brands'] },
      ],
    ],
  };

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
}
