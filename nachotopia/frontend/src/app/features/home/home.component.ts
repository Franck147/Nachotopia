import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { ValuePropositionComponent } from './components/value-proposition/value-proposition.component';
import { SocialProofComponent } from './components/social-proof/social-proof.component';
import { ServicesSectionComponent } from './components/services-section/services-section.component';
import { AdoptionComponent } from './components/adoption/adoption.component';
import { PromotionComponent } from './components/promotion/promotion.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { FaqComponent } from './components/faq/faq.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ValuePropositionComponent,
    SocialProofComponent,
    ServicesSectionComponent,
    AdoptionComponent,
    PromotionComponent,
    PricingComponent,
    FaqComponent,
  ],
  template: `
    <app-hero />
    <app-value-proposition />
    <app-social-proof />
    <app-services-section />
    <app-adoption />
    <app-promotion />
    <app-pricing />
    <app-faq />
  `,
})
export class HomeComponent {}
