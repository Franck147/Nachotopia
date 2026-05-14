import { Component } from '@angular/core';

@Component({
  selector: 'app-adoption',
  standalone: true,
  template: `
    <section id="adoption" class="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <!-- Left: Content -->
          <div>
            <div class="section-tag">
              <span>🐾</span> Pet Adoption
            </div>
            <h2 class="section-title text-brand-navy mb-5">
              Give Love,<br />
              <span class="gradient-text">Get Love Back</span>
            </h2>
            <p class="text-gray-500 text-lg leading-relaxed mb-8">
              Every pet deserves a forever home. We partner with local shelters and rescues to help loving families find their perfect match — with full support from day one.
            </p>

            <!-- Benefits list -->
            <ul class="space-y-4 mb-10">
              @for (benefit of benefits; track benefit.title) {
                <li class="flex items-start gap-4">
                  <div class="w-10 h-10 rounded-2xl bg-pastel-purple flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg class="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-bold text-brand-navy mb-1">{{ benefit.title }}</h4>
                    <p class="text-gray-500 text-sm leading-relaxed">{{ benefit.desc }}</p>
                  </div>
                </li>
              }
            </ul>

            <!-- CTAs -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="btn-primary">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                Browse Available Pets
              </button>
              <button class="btn-outline">
                Learn About Adoption →
              </button>
            </div>

            <!-- Counter badges -->
            <div class="flex gap-6 mt-10 pt-8 border-t border-gray-100">
              @for (counter of counters; track counter.label) {
                <div>
                  <div class="text-2xl font-bold text-brand-navy">{{ counter.value }}</div>
                  <div class="text-gray-400 text-xs">{{ counter.label }}</div>
                </div>
              }
            </div>
          </div>

          <!-- Right: Image & Cards -->
          <div class="relative">
            <!-- Main image -->
            <div class="rounded-3xl overflow-hidden shadow-card-hover">
              <img
                src="https://placehold.co/580x520/F3EEFF/A580FF?text=🐾+Find+Your+Forever+Friend"
                alt="Adoptable pets"
                class="w-full h-auto object-cover"
              />
            </div>

            <!-- Floating card: Available today -->
            <div class="absolute -top-5 -left-5 bg-white rounded-2xl p-4 shadow-card-hover">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-pastel-mint flex items-center justify-center text-xl">🐕</div>
                <div>
                  <div class="text-xs font-bold text-brand-navy">Available Today</div>
                  <div class="text-gray-400 text-xs">48 pets waiting</div>
                </div>
              </div>
            </div>

            <!-- Floating card: Adopted this month -->
            <div class="absolute -bottom-5 -right-5 bg-brand-purple rounded-2xl p-4 shadow-brand">
              <div class="text-white">
                <div class="text-2xl font-bold">127</div>
                <div class="text-white/70 text-xs">Pets adopted this month</div>
                <div class="flex gap-0.5 mt-1">
                  @for (s of [1,2,3,4,5]; track s) {
                    <span class="text-brand-orange text-xs">★</span>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AdoptionComponent {
  benefits = [
    {
      title: 'Helps Save Lives',
      desc: 'Every adoption from our shelter partners directly funds rescue operations and medical care.',
    },
    {
      title: 'Includes Full Health Check',
      desc: 'All adoptable pets come with a complete veterinary exam, vaccinations, and microchip.',
    },
    {
      title: 'Dedicated Support Resources',
      desc: 'Access to our network of trainers, vets, and pet behaviorists for the first 90 days.',
    },
    {
      title: 'Trained & Socialized Pets',
      desc: 'Our team works with each animal to ensure they are ready for a loving family environment.',
    },
  ];

  counters = [
    { value: '1,200+', label: 'Pets Adopted' },
    { value: '50+', label: 'Partner Shelters' },
    { value: '98%', label: 'Success Rate' },
  ];
}
