import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { PetServicesService } from '../../../../core/services/pet-services.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [NgClass],
  template: `
    <section id="faq" class="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div class="max-w-7xl mx-auto">

        <!-- Header -->
        <div class="text-center mb-14">
          <div class="section-tag justify-center">
            <span>✦</span> FAQ
          </div>
          <h2 class="section-title text-brand-navy mb-4">
            Got Questions?<br />
            <span class="gradient-text">We've Got Answers</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

          <!-- Left: Categories sidebar -->
          <div class="lg:col-span-1">

            <div class="bg-white rounded-3xl p-6 shadow-card mb-6">
              <h3 class="font-bold text-brand-navy text-sm uppercase tracking-wider mb-4">Browse by Topic</h3>
              <div class="space-y-2">
                @for (cat of svc.faqCategories(); track cat.id) {
                  <button
                    class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-sm font-medium transition-all duration-200"
                    [ngClass]="catBtnClass(cat.id)"
                    (click)="selectCategory(cat.id)"
                  >
                    <!-- Sin emojis inline: método que devuelve el símbolo -->
                    <span class="text-base w-5 text-center">{{ catIcon(cat.icon) }}</span>
                    {{ cat.label }}
                    <!-- Badge de conteo — ngClass para evitar slashes en [class.xxx] -->
                    <span class="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
                      [ngClass]="catBadgeClass(cat.id)">
                      {{ countByCategory(cat.id) }}
                    </span>
                  </button>
                }
              </div>
            </div>

            <!-- Testimonial bubble -->
            <div class="bg-brand-navy rounded-3xl p-6 relative overflow-hidden">
              <div class="absolute top-4 right-5 text-6xl text-brand-purple/30 font-serif leading-none pointer-events-none">"</div>
              <div class="relative z-10">
                <div class="flex gap-0.5 mb-3">
                  @for (s of [1,2,3,4,5]; track s) {
                    <span class="text-brand-orange text-base">★</span>
                  }
                </div>
                <p class="text-white/80 text-sm leading-relaxed mb-5 italic">
                  "Nachotopia genuinely changed how we care for Max. The grooming team remembers all his quirks, and the vet calls have caught issues early. Customers for life!"
                </p>
                <div class="flex items-center gap-3">
                  <img
                    src="https://placehold.co/44x44/A580FF/ffffff?text=SM"
                    alt="Sarah M."
                    class="w-11 h-11 rounded-full ring-2 ring-brand-purple/50"
                  />
                  <div>
                    <div class="text-white font-bold text-sm">Sarah M.</div>
                    <div class="text-white/50 text-xs">Pet parent to Max — Golden Retriever</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Accordion -->
          <div class="lg:col-span-2">
            <div class="space-y-3">
              @for (item of svc.filteredFaqItems(); track item.id) {
                <div
                  class="bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover cursor-pointer"
                  (click)="toggle(item.id)"
                >
                  <!-- Question row -->
                  <div class="flex items-center justify-between gap-4 p-6">
                    <h4 class="font-semibold text-brand-navy text-sm md:text-base leading-snug">
                      {{ item.question }}
                    </h4>
                    <div
                      class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      [ngClass]="accordionIconClass(item.id)"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                      </svg>
                    </div>
                  </div>

                  <!-- Answer panel -->
                  @if (openItemId() === item.id) {
                    <div class="px-6 pb-6">
                      <div class="h-px bg-gray-100 mb-4"></div>
                      <p class="text-gray-500 text-sm leading-relaxed">{{ item.answer }}</p>
                    </div>
                  }
                </div>
              }
            </div>

            <!-- Still have questions? -->
            <div class="mt-8 bg-pastel-purple rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div class="text-4xl">💬</div>
              <div class="text-center sm:text-left flex-1">
                <h4 class="font-bold text-brand-navy mb-1">Still have questions?</h4>
                <p class="text-gray-500 text-sm">Our friendly team is available Mon–Sat, 8am–8pm.</p>
              </div>
              <button class="btn-primary flex-shrink-0">Chat With Us</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FaqComponent {
  svc = inject(PetServicesService);
  openItemId = signal<string | null>(null);

  private readonly iconMap: Record<string, string> = {
    'help-circle': '?',
    'scissors': '#',
    'tag': '$',
    'shield': 'S',
  };

  toggle(id: string): void {
    this.openItemId.update((current) => (current === id ? null : id));
  }

  selectCategory(id: string): void {
    this.svc.setActiveCategory(id);
    this.openItemId.set(null);
  }

  countByCategory(categoryId: string): number {
    return this.svc.faqItems().filter((item) => item.categoryId === categoryId).length;
  }

  catIcon(icon: string): string {
    return this.iconMap[icon] ?? '•';
  }

  catBtnClass(catId: string): string {
    return this.svc.activeCategory() === catId
      ? 'bg-brand-purple text-white shadow-brand'
      : 'text-gray-600 hover:bg-gray-50';
  }

  catBadgeClass(catId: string): string {
    return this.svc.activeCategory() === catId
      ? 'bg-white/20 text-white'
      : 'bg-gray-100 text-gray-400';
  }

  accordionIconClass(itemId: string): string {
    return this.openItemId() === itemId
      ? 'bg-brand-purple text-white rotate-45'
      : 'bg-gray-100 text-gray-400';
  }
}
