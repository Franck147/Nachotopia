import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="relative min-h-screen gradient-hero flex items-center overflow-hidden">

      <!-- Background decorations -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-20 left-10 w-72 h-72 bg-brand-purple/20 rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-brand-pink/15 rounded-full blur-3xl"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-3xl"></div>
        <!-- Dots grid -->
        <div class="absolute inset-0 opacity-10"
          style="background-image: radial-gradient(circle, #ffffff 1px, transparent 1px); background-size: 40px 40px;">
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          <!-- Left: Content -->
          <div class="text-center lg:text-left animate-fade-in">

            <!-- Badge -->
            <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white/90 text-sm font-medium mb-8">
              <span class="w-2 h-2 bg-brand-mint rounded-full animate-pulse"></span>
              Trusted by 10,000+ pet families
            </div>

            <!-- Headline -->
            <h1 class="section-title text-white mb-6 leading-tight">
              Built by
              <span class="relative">
                <span class="gradient-text">Pet People</span>
              </span>,<br />
              For Pet People
            </h1>

            <!-- Subtext -->
            <p class="text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Premium grooming, expert vet care, and loving adoption services — all in one place. Because your pet deserves the absolute best.
            </p>

            <!-- CTAs -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button class="btn-primary text-base px-8 py-4">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Book an Appointment
              </button>
              <a routerLink="/" fragment="services" class="btn-white text-base px-8 py-4">
                Explore Services →
              </a>
            </div>

            <!-- Quick stats -->
            <div class="flex flex-wrap gap-6 justify-center lg:justify-start">
              @for (stat of heroStats; track stat.label) {
                <div class="text-center lg:text-left">
                  <div class="text-2xl font-bold text-white">{{ stat.value }}</div>
                  <div class="text-white/50 text-xs font-medium">{{ stat.label }}</div>
                </div>
              }
            </div>
          </div>

          <!-- Right: Image / Illustration -->
          <div class="relative flex justify-center lg:justify-end animate-slide-up">
            <!-- Main image card -->
            <div class="relative w-full max-w-md">
              <div class="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src="https://placehold.co/500x580/2d1b69/A580FF?text=🐾+Happy+Pets"
                  alt="Happy pets at Nachotopia"
                  class="w-full h-auto object-cover"
                />
              </div>

              <!-- Floating card: Rating -->
              <div class="absolute -left-6 top-1/4 bg-white rounded-2xl p-4 shadow-card-hover animate-bounce-slow">
                <div class="flex items-center gap-3">
                  <div class="flex gap-0.5">
                    @for (star of [1,2,3,4,5]; track star) {
                      <span class="text-brand-orange text-lg">★</span>
                    }
                  </div>
                  <div>
                    <div class="font-bold text-brand-navy text-sm">4.9/5</div>
                    <div class="text-gray-400 text-xs">2,400+ reviews</div>
                  </div>
                </div>
              </div>

              <!-- Floating card: Pet count -->
              <div class="absolute -right-4 bottom-1/4 bg-brand-purple rounded-2xl p-4 shadow-brand">
                <div class="flex items-center gap-3">
                  <div class="text-3xl">🐶</div>
                  <div>
                    <div class="font-bold text-white text-sm">10,000+</div>
                    <div class="text-white/70 text-xs">Happy pets served</div>
                  </div>
                </div>
              </div>

              <!-- Floating badge: First visit -->
              <div class="absolute -top-4 right-8 bg-brand-mint rounded-full px-4 py-2 shadow-lg">
                <span class="text-brand-navy text-xs font-bold">✦ First Visit 20% Off</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom wave -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" class="w-full" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white"/>
        </svg>
      </div>
    </section>
  `,
})
export class HeroComponent {
  heroStats = [
    { value: '10K+', label: 'Happy Pets' },
    { value: '50+', label: 'Experts' },
    { value: '5★', label: 'Rated' },
  ];
}
