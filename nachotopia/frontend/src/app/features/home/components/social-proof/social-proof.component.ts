import { Component, inject } from '@angular/core';
import { PetServicesService } from '../../../../core/services/pet-services.service';

@Component({
  selector: 'app-social-proof',
  standalone: true,
  template: `
    <section class="bg-gradient-to-br from-brand-navy to-[#2d1b69] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div class="max-w-7xl mx-auto relative">

        <!-- Decorative blobs -->
        <div class="absolute top-0 right-0 w-72 h-72 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 w-48 h-48 bg-brand-pink/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10">
          <!-- Header -->
          <div class="text-center mb-14">
            <div class="section-tag text-brand-mint justify-center">
              <span>★★★★★</span> Social Proof
            </div>
            <h2 class="section-title text-white mb-4">
              Trusted by Thousands of<br />
              <span class="text-brand-purple">Loving Pet Parents</span>
            </h2>
            <p class="section-subtitle text-white/60 mx-auto">
              Don't just take our word for it — here's what the Nachotopia family says.
            </p>
          </div>

          <!-- Avatars row -->
          <div class="flex justify-center mb-10">
            <div class="flex -space-x-3">
              @for (avatar of petAvatars; track avatar.alt) {
                <!-- border-2 en lugar del inexistente border-3; border-color por inline style -->
                <div
                  class="w-12 h-12 rounded-full overflow-hidden ring-2 ring-brand-purple/30 hover:z-10 hover:scale-110 transition-transform duration-200 cursor-pointer"
                  style="border: 3px solid #1A1B4B;"
                >
                  <img [src]="avatar.src" [alt]="avatar.alt" class="w-full h-full object-cover" />
                </div>
              }
              <div
                class="w-12 h-12 rounded-full bg-brand-purple flex items-center justify-center text-white text-xs font-bold ring-2 ring-brand-purple/30"
                style="border: 3px solid #1A1B4B;"
              >+9K</div>
            </div>
          </div>

          <!-- Rating -->
          <div class="flex justify-center items-center gap-3 mb-14">
            <div class="flex gap-1">
              @for (s of [1,2,3,4,5]; track s) {
                <span class="text-brand-orange text-2xl">★</span>
              }
            </div>
            <span class="text-white text-xl font-bold">4.9</span>
            <span class="text-white/50 text-sm">from 2,400+ reviews</span>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            @for (stat of svc.socialStats(); track stat.label) {
              <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors duration-200 group">
                <div class="text-4xl font-bold font-display text-white mb-1 group-hover:text-brand-purple transition-colors duration-200">
                  {{ stat.value }}
                </div>
                <div class="text-white/60 text-sm font-medium">{{ stat.label }}</div>
              </div>
            }
          </div>

          <!-- Partner bar -->
          <div class="mt-16 pt-10 border-t border-white/10">
            <p class="text-center text-white/40 text-xs font-medium uppercase tracking-widest mb-8">
              Featured in & certified by
            </p>
            <div class="flex flex-wrap justify-center gap-8 md:gap-16 items-center">
              @for (partner of partners; track partner) {
                <div class="text-white/30 font-bold text-sm md:text-base tracking-widest uppercase hover:text-white/60 transition-colors cursor-pointer">
                  {{ partner }}
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SocialProofComponent {
  svc = inject(PetServicesService);

  petAvatars = [
    { src: 'https://placehold.co/48x48/A580FF/ffffff?text=🐕', alt: 'Dog owner' },
    { src: 'https://placehold.co/48x48/FFB347/ffffff?text=🐈', alt: 'Cat owner' },
    { src: 'https://placehold.co/48x48/FF69B4/ffffff?text=🐇', alt: 'Rabbit owner' },
    { src: 'https://placehold.co/48x48/7EDEC4/ffffff?text=🐩', alt: 'Poodle owner' },
    { src: 'https://placehold.co/48x48/A580FF/ffffff?text=🦮', alt: 'Guide dog owner' },
    { src: 'https://placehold.co/48x48/FFB347/1A1B4B?text=🐾', alt: 'Pet owner' },
  ];

  partners = ['PetCare USA', 'AVMA', 'Shelter Net', 'PetFirst', 'AKC'];
}
