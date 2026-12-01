import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-profile',
  template: `
    <main class="mx-auto min-h-[70vh] max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand">Your space</p>
      <h1 class="mt-2 text-3xl font-black tracking-tight text-[#282c3f] sm:text-4xl">My profile</h1>
      <p class="mt-2 text-sm text-[#686b78]">All your Jeereya essentials, in one place.</p>

      <div class="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside class="h-fit rounded-2xl border border-[#ececf0] bg-white p-5 shadow-sm">
          <div class="flex items-center gap-4 border-b border-[#ececf0] pb-5">
            <div
              class="grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-xl font-black text-brand"
              aria-hidden="true"
            >
              J
            </div>
            <div>
              <p class="font-bold text-[#282c3f]">Hello, Jeereya fan</p>
              <p class="mt-1 text-xs text-[#777986]">Your style starts here.</p>
            </div>
          </div>
          <nav class="mt-3 space-y-1" aria-label="Profile menu">
            <a
              href="#account"
              class="flex rounded-lg bg-brand-soft px-3 py-3 text-sm font-bold text-brand"
              >Account overview</a
            >
            <a
              href="#orders"
              class="flex rounded-lg px-3 py-3 text-sm font-medium text-[#555866] transition hover:bg-[#f8f8fa]"
              >Orders & returns</a
            >
            <a
              href="#saved"
              class="flex rounded-lg px-3 py-3 text-sm font-medium text-[#555866] transition hover:bg-[#f8f8fa]"
              >Saved addresses</a
            >
            <a
              href="#preferences"
              class="flex rounded-lg px-3 py-3 text-sm font-medium text-[#555866] transition hover:bg-[#f8f8fa]"
              >Style preferences</a
            >
          </nav>
        </aside>

        <div class="space-y-5">
          <section
            id="account"
            class="rounded-2xl border border-[#ececf0] bg-white p-5 shadow-sm sm:p-7"
          >
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 class="text-lg font-bold text-[#282c3f]">Account details</h2>
                <p class="mt-1 text-sm text-[#777986]">
                  Your details help us make your experience better.
                </p>
              </div>
              <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"
                >PROFILE READY</span
              >
            </div>
            <div class="mt-6 grid gap-5 sm:grid-cols-2">
              <div class="rounded-xl bg-[#f8f8fa] p-4">
                <p class="text-xs font-semibold text-[#858794]">FULL NAME</p>
                <p class="mt-2 text-sm font-semibold text-[#282c3f]">Jeereya Shopper</p>
              </div>
              <div class="rounded-xl bg-[#f8f8fa] p-4">
                <p class="text-xs font-semibold text-[#858794]">EMAIL ADDRESS</p>
                <p class="mt-2 text-sm font-semibold text-[#282c3f]">Add your email address</p>
              </div>
              <div class="rounded-xl bg-[#f8f8fa] p-4">
                <p class="text-xs font-semibold text-[#858794]">MOBILE NUMBER</p>
                <p class="mt-2 text-sm font-semibold text-[#282c3f]">Add your mobile number</p>
              </div>
              <div class="rounded-xl bg-[#f8f8fa] p-4">
                <p class="text-xs font-semibold text-[#858794]">STYLE PROFILE</p>
                <p class="mt-2 text-sm font-semibold text-[#282c3f]">
                  Discover your next favourite
                </p>
              </div>
            </div>
            <button
              type="button"
              class="mt-6 rounded-full border border-brand px-5 py-2.5 text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
            >
              Edit profile
            </button>
          </section>

          <section
            id="orders"
            class="rounded-2xl border border-[#ececf0] bg-white p-5 shadow-sm sm:p-7"
          >
            <div class="flex items-center justify-between gap-4">
              <div>
                <h2 class="text-lg font-bold text-[#282c3f]">Your orders</h2>
                <p class="mt-1 text-sm text-[#777986]">
                  The good stuff you've picked up will show up here.
                </p>
              </div>
              <span class="text-2xl" aria-hidden="true">📦</span>
            </div>
            <a
              routerLink="/bag"
              class="mt-5 inline-flex text-sm font-bold text-brand hover:underline"
            >
              Head to your bag <span class="ml-1" aria-hidden="true">→</span>
            </a>
          </section>

          <section
            id="addresses"
            class="rounded-2xl border border-[#ececf0] bg-white p-5 shadow-sm sm:p-7"
          >
            <h2 class="text-lg font-bold text-[#282c3f]">Saved addresses</h2>
            <p class="mt-2 text-sm text-[#777986]">
              Your saved delivery addresses will appear here.
            </p>
          </section>
          <section id="saved" class="rounded-2xl bg-brand-soft p-5 sm:p-7">
            <h2 class="font-bold text-[#282c3f]">Made for your kind of style</h2>
            <p class="mt-1 text-sm text-[#686b78]">
              Save your favourites and make checkout a breeze.
            </p>
            <a
              routerLink="/"
              class="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Explore the collection
            </a>
          </section>
        </div>
      </div>
    </main>
  `,
})
export class ProfileComponent {}
