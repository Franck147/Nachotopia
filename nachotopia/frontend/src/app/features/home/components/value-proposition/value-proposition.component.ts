import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { PetServicesService } from '../../../../core/services/pet-services.service';

@Component({
  selector: 'app-value-proposition',
  standalone: true,
  imports: [NgClass],
  template: `
    <section class="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      <!-- Section Header -->
      <div class="text-center mb-14">
        <div class="section-tag justify-center">
          <span>✦</span> Why Nachotopia
        </div>
        <h2 class="section-title text-brand-navy mb-4">
          Everything Your Pet Needs,<br />
          <span class="gradient-text">All in One Place</span>
        </h2>
        <p class="section-subtitle mx-auto">
          Three pillars of excellence that make us the most trusted pet service platform in the city.
        </p>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        @for (card of svc.valueCards(); track card.id; let i = $index) {

          <!-- [ngClass] en lugar de [class] para no sobreescribir clases estáticas -->
          <div
            class="relative rounded-3xl p-8 text-white overflow-hidden group card-hover cursor-pointer"
            [ngClass]="card.bgColor"
          >
            <!-- Background pattern -->
            <div class="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-12 translate-x-12 group-hover:scale-125 transition-transform duration-500 pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-black/10 translate-y-8 -translate-x-8 pointer-events-none"></div>

            <!-- Number badge -->
            <div class="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
              0{{ i + 1 }}
            </div>

            <!-- Icon -->
            <div class="relative mb-6">
              <div class="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                @if (card.icon === 'sparkles') {
                  <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M5 3l1.5 3.5L10 8l-3.5 1.5L5 13l-1.5-3.5L0 8l3.5-1.5L5 3zm14 1l1 2.5L22.5 8 20 9l-1 2.5L17.5 9 15 8l2.5-1L18 4zm-7 7l1.5 3.5 3.5 1.5-3.5 1.5L12 21l-1.5-3.5L7 16l3.5-1.5L12 11z"/>
                  </svg>
                }
                @if (card.icon === 'heart') {
                  <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                }
                @if (card.icon === 'home-heart') {
                  <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                  </svg>
                }
              </div>
            </div>

            <!-- Content -->
            <h3 class="text-2xl font-bold font-display mb-3 relative">{{ card.title }}</h3>
            <p class="text-white/80 leading-relaxed relative text-sm">{{ card.description }}</p>

            <!-- Learn more -->
            <div class="mt-8 flex items-center gap-2 text-white/90 text-sm font-semibold group-hover:gap-3 transition-all duration-200 relative">
              Learn more
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class ValuePropositionComponent {
  svc = inject(PetServicesService);
}
