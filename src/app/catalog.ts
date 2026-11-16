export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 'floral-kurta',
    name: 'Floral Print Straight Kurta',
    category: 'Ethnic Wear',
    price: 899,
    originalPrice: 1999,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85',
    badge: 'BESTSELLER',
  },
  {
    id: 'linen-shirt',
    name: 'Relaxed Fit Linen Shirt',
    category: 'Casual Wear',
    price: 1199,
    originalPrice: 2499,
    image:
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'active-set',
    name: 'Everyday Active Co-ord Set',
    category: "Women's Activewear",
    price: 1499,
    originalPrice: 2999,
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85',
    badge: 'TRENDING',
  },
  {
    id: 'weekend-dress',
    name: 'Printed Weekend Midi Dress',
    category: 'Western Wear',
    price: 1299,
    originalPrice: 2599,
    image:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'linen-lounge',
    name: 'Soft Stripe Lounge Set',
    category: 'Loungewear',
    price: 999,
    originalPrice: 1999,
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'daily-sneakers',
    name: 'Classic Everyday Sneakers',
    category: 'Sportswear',
    price: 1799,
    originalPrice: 3599,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85',
    badge: 'JUST IN',
  },
];

export const collections = [
  {
    title: 'Ethnic Wear',
    offer: '50-80% OFF',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Casual Wear',
    offer: '40-80% OFF',
    image:
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: "Men's Activewear",
    offer: '30-70% OFF',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: "Women's Activewear",
    offer: '30-70% OFF',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Western Wear',
    offer: '40-80% OFF',
    image:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Sportswear',
    offer: '30-80% OFF',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Loungewear',
    offer: '30-60% OFF',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Innerwear',
    offer: 'UP TO 70% OFF',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Lingerie',
    offer: 'UP TO 70% OFF',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Watches',
    offer: 'UP TO 80% OFF',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Grooming',
    offer: 'UP TO 60% OFF',
    image:
      'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Beauty & Makeup',
    offer: 'UP TO 70% OFF',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85',
  },
];
