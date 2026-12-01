import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the fashion header and search field', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('img.brand-logo')?.getAttribute('alt')).toBe('Jeereya');
    expect(compiled.querySelector('nav[aria-label="Shop categories"]')?.textContent).toContain(
      'WOMEN',
    );
    expect(
      compiled.querySelector('input[aria-label="Search for products, brands and more"]'),
    ).not.toBeNull();
    expect(compiled.querySelector('button[aria-label="Profile"]')).not.toBeNull();
    expect(compiled.querySelector('a[routerLink="/wishlist"]')).not.toBeNull();
    expect(compiled.querySelector('a[routerLink="/bag"]')).not.toBeNull();
  });

  it('updates the active category when a category is selected', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const categoryToSelect = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Shop categories"] a'),
    ).find((link) => link.getAttribute('aria-current') !== 'page');

    categoryToSelect?.click();
    fixture.detectChanges();

    expect(categoryToSelect?.getAttribute('aria-current')).toBe('page');
    expect(compiled.querySelector('.mega-menu')).not.toBeNull();
  });

  it('opens the hovered category menu and closes it on pointer exit', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const womenCategory = compiled.querySelector<HTMLAnchorElement>('a[href="#women"]');

    womenCategory?.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(compiled.querySelector('.mega-menu')?.textContent).toContain('Indian & Fusion Wear');
    expect(compiled.querySelector('.menu-backdrop')).not.toBeNull();
    expect(compiled.querySelector('button[aria-label="Profile"]')).not.toBeNull();

    compiled.querySelector('header')?.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();

    expect(compiled.querySelector('.mega-menu')).toBeNull();
  });

  it('navigates to the profile and shopping bag pages', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const profileButton = compiled.querySelector<HTMLButtonElement>('button[aria-label="Profile"]');
    profileButton?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('#profile-menu')?.textContent).toContain('Welcome to Jeereya');
    compiled.querySelector<HTMLAnchorElement>('#profile-menu a[routerLink="/auth"]')?.click();

    await fixture.whenStable();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('Login');

    compiled.querySelector<HTMLAnchorElement>('a[href="/bag"]')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('Your bag');
  });
});
