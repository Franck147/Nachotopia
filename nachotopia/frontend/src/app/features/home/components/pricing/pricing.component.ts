import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PetServicesService } from '../../../../core/services/pet-services.service';
import { PricingPlan } from '../../../../shared/models';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [NgClass, RouterLink],
  template: `
    <section id="pricing" class="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">

        <!-- Header -->
        <div class="text-center mb-12">
          <div class="section-tag justify-center">
            <span>✦</span> Pricing Plans
          </div>
          <h2 class="section-title text-brand-navy mb-4">
            Simple, Transparent<br />
            <span class="gradient-text">Pricing for Every Family</span>
          </h2>
          <p class="section-subtitle mx-auto mb-8">
            No hidden fees. Cancel anytime. Start with a 14-day free trial on any plan.
          </p>

          <!-- Toggle Monthly / Annual -->
          <div class="inline-flex items-center bg-gray-100 rounded-full p-1.5 gap-1">
            <button
              class="px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              [ngClass]="!isAnnual() ? 'bg-white text-brand-navy shadow-card' : 'text-gray-500'"
              (click)="isAnnual.set(false)"
            >Monthly</button>
            <button
              class="px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2"
              [ngClass]="isAnnual() ? 'bg-white text-brand-navy shadow-card' : 'text-gray-500'"
              (click)="isAnnual.set(true)"
            >
              Annually
              <span class="text-xs bg-brand-mint text-brand-navy font-bold px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <!-- Plans Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          @for (plan of svc.pricingPlans(); track plan.id) {

            <div [ngClass]="cardClass(plan)">

              <!-- Popular badge -->
              @if (plan.isPopular) {
                <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-purple text-white text-xs font-bold px-5 py-1.5 rounded-full shadow-brand whitespace-nowrap">
                  ✦ Most Popular
                </div>
              }

              <!-- Plan header -->
              <div class="mb-6">
                <h3
                  class="text-lg font-bold font-display mb-1"
                  [ngClass]="plan.isPopular ? 'text-white' : 'text-brand-navy'"
                >{{ plan.name }}</h3>
                <p class="text-sm" [ngClass]="plan.isPopular ? 'text-white/60' : 'text-gray-400'">
                  {{ plan.description }}
                </p>
              </div>

              <!-- Price display -->
              <div class="mb-8">
                <div class="flex items-end gap-1">
                  <span
                    class="text-5xl font-bold font-display"
                    [ngClass]="plan.isPopular ? 'text-white' : 'text-brand-navy'"
                  >{{ currentPrice(plan) }}</span>
                  <span class="mb-2 text-sm" [ngClass]="plan.isPopular ? 'text-white/50' : 'text-gray-400'">/mo</span>
                </div>
                @if (isAnnual()) {
                  <p class="text-xs mt-1" [ngClass]="plan.isPopular ? 'text-brand-mint' : 'text-brand-purple'">
                    Billed {{ annualBilling(plan) }} — save {{ annualSavings(plan) }}
                  </p>
                }
              </div>

              <!-- Features list -->
              <ul class="space-y-3 mb-8 flex-1">
                @for (feature of plan.features; track feature) {
                  <li class="flex items-start gap-3 text-sm">
                    <span
                      class="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      [ngClass]="plan.isPopular ? 'bg-brand-mint' : 'bg-pastel-purple'"
                    >
                      <svg class="w-3 h-3" [ngClass]="plan.isPopular ? 'text-brand-navy' : 'text-brand-purple'"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </span>
                    <span [ngClass]="plan.isPopular ? 'text-white/80' : 'text-gray-600'">{{ feature }}</span>
                  </li>
                }
                @for (item of plan.notIncluded; track item) {
                  <li class="flex items-start gap-3 text-sm opacity-40">
                    <span class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </span>
                    <span [ngClass]="plan.isPopular ? 'text-white/40' : 'text-gray-400'">{{ item }}</span>
                  </li>
                }
              </ul>

              <!-- CTA Button -->
              <button
                class="w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-200 active:scale-95"
                [ngClass]="btnClass(plan)"
              >{{ plan.ctaLabel }}</button>
            </div>
          }
        </div>

        <!-- Footer note -->
        <p class="text-center text-gray-400 text-sm mt-10">
          All plans include a 14-day free trial. No credit card required.
          <a routerLink="/" fragment="faq" class="text-brand-purple hover:underline ml-1">Questions? See FAQ →</a>
        </p>
      </div>
    </section>
  `,
})
export class PricingComponent {
  svc = inject(PetServicesService);
  isAnnual = signal(false);

  currentPrice(plan: PricingPlan): string {
    const p = this.isAnnual() ? plan.annualPrice : plan.monthlyPrice;
    return '$' + p;
  }

  annualBilling(plan: PricingPlan): string {
    return '$' + plan.annualPrice * 12 + '/year';
  }

  annualSavings(plan: PricingPlan): string {
    return '$' + (plan.monthlyPrice - plan.annualPrice) * 12;
  }

  cardClass(plan: PricingPlan): string {
    const base = 'relative rounded-3xl border-2 p-8 flex flex-col transition-all duration-300';
    const theme = plan.isPopular
      ? 'shadow-brand-lg scale-105 bg-brand-navy'
      : 'bg-white';
    return `${base} ${plan.accentColor} ${theme}`;
  }

  btnClass(plan: PricingPlan): string {
    return plan.isPopular
      ? 'bg-brand-purple text-white hover:opacity-90 shadow-brand'
      : 'bg-gray-100 text-brand-navy hover:bg-gray-200';
  }
}
