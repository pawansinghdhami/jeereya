import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthApiService } from './auth-api.service';
import { WishlistApiService } from './wishlist-api.service';

describe('WishlistApiService', () => {
  let service: WishlistApiService;
  let httpTesting: HttpTestingController;
  let authApi: AuthApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(WishlistApiService);
    httpTesting = TestBed.inject(HttpTestingController);
    authApi = TestBed.inject(AuthApiService);
    authApi.saveAccessToken('test-access-token');
  });

  afterEach(() => {
    httpTesting.verify();
    authApi.clearAccessToken();
  });

  it('loads the signed-in user wishlist with the bearer token', () => {
    service.findAll().subscribe((items) => expect(items).toEqual([]));

    const request = httpTesting.expectOne('http://192.168.31.243:3000/cart/wishlist');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer test-access-token');
    request.flush([]);
  });

  it('adds and removes products using the wishlist endpoints', () => {
    service.add(42).subscribe();
    const addRequest = httpTesting.expectOne('http://192.168.31.243:3000/cart/wishlist/items');
    expect(addRequest.request.method).toBe('POST');
    expect(addRequest.request.body).toEqual({ product_id_num: 42 });
    expect(addRequest.request.headers.get('Authorization')).toBe('Bearer test-access-token');
    addRequest.flush({ wishlist_item_id_num: 1, product: { product_id_num: 42 } });

    service.remove(42).subscribe();
    const removeRequest = httpTesting.expectOne(
      'http://192.168.31.243:3000/cart/wishlist/items/42',
    );
    expect(removeRequest.request.method).toBe('DELETE');
    expect(removeRequest.request.headers.get('Authorization')).toBe('Bearer test-access-token');
    removeRequest.flush(null);
  });
});
