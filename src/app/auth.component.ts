import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize, type Observable, switchMap } from 'rxjs';
import { AuthApiService } from './auth-api.service';
import { WishlistApiService } from './wishlist-api.service';

@Component({
  selector: 'app-auth',
  imports: [RouterLink],
  template: `
    <main class="min-h-[70vh] px-4 py-10 sm:px-8">
      <div class="mx-auto max-w-md rounded-lg border border-[#ececf0] bg-white shadow-sm">
        <div class="h-30 bg-gradient-to-r from-[#ff4b91] to-[#ff7cab] px-6 py-5 text-white">
          <p class="text-xs font-bold uppercase tracking-widest">Jeereya</p>
          <p class="mt-2 text-xl font-black">Find your next favourite</p>
        </div>

        <div class="px-6 py-7">
          <div class="mb-6 flex border-b border-[#ececf0]">
            <button
              type="button"
              class="flex-1 border-b-2 py-3 text-sm font-bold"
              [class.border-brand]="mode() === 'login'"
              [class.text-brand]="mode() === 'login'"
              [class.border-transparent]="mode() !== 'login'"
              (click)="setMode('login')"
            >
              Login
            </button>

            <button
              type="button"
              class="flex-1 border-b-2 py-3 text-sm font-bold"
              [class.border-brand]="mode() === 'signup'"
              [class.text-brand]="mode() === 'signup'"
              [class.border-transparent]="mode() !== 'signup'"
              (click)="setMode('signup')"
            >
              Signup
            </button>
          </div>

          <form class="space-y-4" (submit)="submit($event)">
            <label class="block">
              <span class="mb-1.5 block text-xs font-bold text-[#555866]"> Mobile number </span>
              <div
                class="flex h-12 items-center rounded border border-[#d9dae1] focus-within:border-brand"
              >
                <span class="px-3 text-sm font-semibold text-[#555866]">+91</span>
                <span class="h-5 w-px bg-[#d9dae1]"></span>
                <input
                  class="h-full min-w-0 flex-1 px-3 text-sm outline-none"
                  type="tel"
                  inputmode="numeric"
                  maxlength="10"
                  placeholder="Mobile number"
                  [value]="mobile()"
                  (input)="updateMobile($event)"
                />
              </div>
            </label>

            <label class="block">
              <span class="mb-1.5 block text-xs font-bold text-[#555866]"> Password </span>
              <input
                class="h-12 w-full rounded border border-[#d9dae1] px-3 text-sm outline-none focus:border-brand"
                type="password"
                minlength="12"
                maxlength="128"
                autocomplete="current-password"
                placeholder="Enter your password"
                [value]="password()"
                (input)="updatePassword($event)"
              />
            </label>

            @if (mode() === 'signup') {
              <label class="flex items-start gap-2 text-xs leading-5 text-[#686b78]">
                <input
                  type="checkbox"
                  class="mt-1 accent-brand"
                  [checked]="acceptedTerms()"
                  (change)="toggleTerms($event)"
                />
                <span>
                  By continuing, I agree to the
                  <a href="#" class="font-semibold text-brand">Terms of Use</a>
                  and
                  <a href="#" class="font-semibold text-brand">Privacy Policy</a>.
                </span>
              </label>
            }

            <button
              type="submit"
              class="h-12 w-full rounded bg-brand text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              [disabled]="!canSubmit() || loading()"
            >
              {{ loading() ? 'PLEASE WAIT...' : mode() === 'login' ? 'LOGIN' : 'CREATE ACCOUNT' }}
            </button>
          </form>

          @if (message()) {
            <p class="mt-4 text-center text-xs font-semibold text-[#686b78]" role="status">
              {{ message() }}
            </p>
          }

          <a routerLink="/" class="mt-5 block text-center text-xs font-bold text-brand">
            Continue without login
          </a>
        </div>
      </div>
    </main>
  `,
})
export class AuthComponent {
  protected readonly mode = signal<'login' | 'signup'>('login');
  protected readonly mobile = signal('');
  protected readonly password = signal('');
  protected readonly acceptedTerms = signal(false);
  protected readonly message = signal('');
  private readonly authApi = inject(AuthApiService);
  protected readonly loading = signal(false);
  private readonly wishlistApi = inject(WishlistApiService);

  protected setMode(mode: 'login' | 'signup'): void {
    this.mode.set(mode);
    this.message.set('');
  }

  protected updateMobile(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.mobile.set(value.replace(/\D/g, '').slice(0, 10));
  }

  protected updatePassword(event: Event): void {
    this.password.set((event.target as HTMLInputElement).value);
  }

  protected toggleTerms(event: Event): void {
    this.acceptedTerms.set((event.target as HTMLInputElement).checked);
  }

  protected canSubmit(): boolean {
    if (!/^\d{10}$/.test(this.mobile())) {
      return false;
    }
    if (this.password().length < 12) {
      return false;
    }
    if (this.mode() === 'signup' && !this.acceptedTerms()) {
      return false;
    }

    return true;
  }

  protected submit(event: SubmitEvent): void {
    event.preventDefault();

    if (!this.canSubmit() || this.loading()) {
      return;
    }

    const isSignup = this.mode() === 'signup';
    const mobileNumber = `+91${this.mobile()}`;
    this.loading.set(true);

    if (isSignup) {
      this.authApi
        .signup(mobileNumber, this.password())
        .pipe(finalize(() => this.loading.set(false)))
        .subscribe({
          next: () => {
            this.setMode('login');
            this.password.set('');
            this.acceptedTerms.set(false);
            this.message.set('Account created. Please log in.');
          },
          error: (error: unknown) => {
            this.message.set(this.getErrorMessage(error));
          },
        });

      return;
    }

    this.authApi
      .login(mobileNumber, this.password())
      .pipe(
        switchMap((response) => {
          this.authApi.saveAccessToken(response.accessToken);
          return this.authApi.getMe(response.accessToken);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (user) => {
          this.message.set(`Logged in as ${user.user_mobile_num}.`);
          this.wishlistApi.findAll().subscribe({
            error: () => {
              this.message.set(
                `Logged in as ${user.user_mobile_num}, but wishlist count could not be loaded.`,
              );
            },
          })
        },
        error: (error: unknown) => {
          this.authApi.clearAccessToken();
          this.message.set(this.getErrorMessage(error));
        },
      });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Could not reach the server. check that the backend is running.';
      }

      const serverMessage = error.error?.message;
      if (Array.isArray(serverMessage)) {
        return serverMessage.join(' ');
      }
      if (typeof serverMessage === 'string') {
        return serverMessage;
      }
    }
    return 'Something went wrong. Please try again.';
  }
}
