import { Component, signal, computed, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgClass],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" [ngClass]="navClass()">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">

          <!-- Logo -->
          <a routerLink="/" class="flex items-center gap-3 group flex-shrink-0">
            <div class="w-10 h-10 bg-brand-purple rounded-2xl flex items-center justify-center shadow-brand transition-shadow duration-300 group-hover:shadow-brand-lg">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.35 3A3.36 3.36 0 0 0 5 6.36a3.36 3.36 0 0 0 3.35 3.35A3.36 3.36 0 0 0 11.7 6.36 3.36 3.36 0 0 0 8.35 3m7.3 0a3.36 3.36 0 0 0-3.35 3.36 3.36 3.36 0 0 0 3.35 3.35 3.36 3.36 0 0 0 3.35-3.35A3.36 3.36 0 0 0 15.65 3M3 8.7a3.35 3.35 0 0 0-3 3.33 3.35 3.35 0 0 0 3.35 3.35A3.35 3.35 0 0 0 6.7 12.03 3.35 3.35 0 0 0 3.35 8.7H3m17.65 0a3.35 3.35 0 0 0-3.35 3.33 3.35 3.35 0 0 0 3.35 3.35A3.35 3.35 0 0 0 24 12.03a3.35 3.35 0 0 0-3.35-3.33M12 11a5 5 0 0 0-5 5v1a5 5 0 0 0 5 5 5 5 0 0 0 5-5v-1a5 5 0 0 0-5-5z"/>
              </svg>
            </div>
            <span
              class="text-xl font-bold font-display transition-colors duration-300"
              [ngClass]="scrolled() ? 'text-brand-navy' : 'text-white'"
            >Nachotopia</span>
          </a>

          <!-- Desktop Nav Links -->
          <div class="hidden md:flex items-center gap-8">
            @for (link of navLinks; track link.label) {
              <a
                routerLink="/"
                [fragment]="link.fragment"
                class="font-medium text-sm transition-colors duration-200 hover:text-brand-purple"
                [ngClass]="scrolled() ? 'text-gray-600' : 'text-white'"
              >{{ link.label }}</a>
            }
          </div>

          <!-- Desktop CTA -->
          <div class="hidden md:flex items-center gap-4">
            <a
              routerLink="/"
              fragment="pricing"
              class="text-sm font-medium transition-colors duration-200"
              [ngClass]="scrolled() ? 'text-gray-500' : 'text-white'"
            >Sign In</a>
            <button class="px-5 py-2.5 bg-brand-purple text-white font-semibold rounded-full text-sm hover:opacity-90 active:scale-95 transition-all duration-200 shadow-brand hover:shadow-brand-lg">
              Book Now ✦
            </button>
          </div>

          <!-- Mobile Toggle — sin arrow function: usa método toggleMenu() -->
          <button
            class="md:hidden p-2 rounded-lg transition-colors"
            [ngClass]="scrolled() ? 'text-gray-700' : 'text-white'"
            (click)="toggleMenu()"
            aria-label="Toggle menu"
          >
            @if (!mobileOpen()) {
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            } @else {
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            }
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <div class="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div class="px-4 py-6 flex flex-col gap-4">
            @for (link of navLinks; track link.label) {
              <a
                routerLink="/"
                [fragment]="link.fragment"
                class="text-gray-700 font-medium py-2 border-b border-gray-50 hover:text-brand-purple transition-colors"
                (click)="mobileOpen.set(false)"
              >{{ link.label }}</a>
            }
            <button class="btn-primary w-full mt-2">Book Now ✦</button>
          </div>
        </div>
      }
    </nav>
  `,
})
export class NavbarComponent {
  scrolled = signal(false);
  mobileOpen = signal(false);

  navClass = computed(() =>
    this.scrolled()
      ? 'bg-white/95 backdrop-blur-md shadow-md'
      : 'bg-transparent'
  );

  navLinks = [
    { label: 'Services', fragment: 'services' },
    { label: 'Pricing', fragment: 'pricing' },
    { label: 'Adoption', fragment: 'adoption' },
    { label: 'FAQ', fragment: 'faq' },
  ];

  toggleMenu(): void {
    this.mobileOpen.update((open) => !open);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }
}
