import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { PetServicesService } from '../../../../core/services/pet-services.service';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [NgClass],
  template: `
    <section id="services" class="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div class="max-w-7xl mx-auto">

        <!-- Header -->
        <div class="text-center mb-14">
          <div class="section-tag justify-center">
            <span>✦</span> Our Services
          </div>
          <h2 class="section-title text-brand-navy mb-4">
            Premium Care for<br />
            <span class="gradient-text">Every Pet, Every Need</span>
          </h2>
          <p class="section-subtitle mx-auto">
            Six specialized services designed to keep your furry family members healthy, happy, and looking their best.
          </p>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (service of svc.services(); track service.id) {

            <!-- [ngClass] para no sobreescribir las clases estáticas -->
            <div
              class="relative bg-white rounded-3xl p-7 border card-hover cursor-pointer group overflow-hidden"
              [ngClass]="service.color"
            >
              <!-- Popular badge -->
              @if (service.badge) {
                <div class="absolute top-5 right-5 bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-full">
                  {{ service.badge }}
                </div>
              }

              <!-- Icon -->
              <div class="w-14 h-14 rounded-2xl bg-white shadow-card flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                @if (service.icon === 'scissors') {
                  <svg class="w-7 h-7 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"/>
                  </svg>
                }
                @if (service.icon === 'stethoscope') {
                  <svg class="w-7 h-7 text-brand-mint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                }
                @if (service.icon === 'award') {
                  <svg class="w-7 h-7 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="6" stroke-width="2"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                  </svg>
                }
                @if (service.icon === 'home') {
                  <svg class="w-7 h-7 text-brand-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                  </svg>
                }
                @if (service.icon === 'sun') {
                  <svg class="w-7 h-7 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5" stroke-width="2"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                }
                @if (service.icon === 'leaf') {
                  <svg class="w-7 h-7 text-brand-mint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M5 3s2 9 10 13L5 21M19 3c0 0-1.71 12.77-14 12.77"/>
                  </svg>
                }
              </div>

              <!-- Content -->
              <h3 class="text-lg font-bold text-brand-navy mb-2 font-display">{{ service.name }}</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-5">{{ service.description }}</p>

              <!-- Footer -->
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-2xl font-bold text-brand-navy">{{ servicePrice(service.price) }}</span>
                  <span class="text-gray-400 text-sm ml-1">/ {{ service.duration }}</span>
                </div>
                <button class="w-9 h-9 rounded-full bg-brand-navy text-white flex items-center justify-center group-hover:bg-brand-purple transition-colors duration-200 text-sm">
                  →
                </button>
              </div>
            </div>
          }
        </div>

        <!-- Bottom CTA -->
        <div class="text-center mt-12">
          <p class="text-gray-500 text-sm mb-4">Can't find what you're looking for?</p>
          <button class="btn-outline">View All Services</button>
        </div>
      </div>
    </section>
  `,
})
export class ServicesSectionComponent {
  svc = inject(PetServicesService);

  servicePrice(price: number): string {
    return '$' + price;
  }
}
