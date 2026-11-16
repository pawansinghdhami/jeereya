import { BagService } from './bag.service';
import { products } from './catalog';

describe('BagService', () => {
  it('tracks quantities and totals, then removes products at zero', () => {
    const bag = new BagService();
    const product = products[0];

    bag.add(product);
    bag.add(product);

    expect(bag.count()).toBe(2);
    expect(bag.subtotal()).toBe(product.price * 2);

    bag.changeQuantity(product.id, -1);
    expect(bag.count()).toBe(1);

    bag.changeQuantity(product.id, -1);
    expect(bag.items()).toEqual([]);
    expect(bag.subtotal()).toBe(0);
  });
});
